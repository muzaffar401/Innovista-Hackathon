'use client';

import { 
  ScanSearch, 
  Map, 
  FileText, 
  Siren, 
  Bot,
  Eye,
  Heart,
  Zap,
  Shield,
  Globe,
  Smartphone,
  ChevronRight,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DocsPage() {
  return (
    <div className="flex flex-col gap-16 w-full max-w-5xl mx-auto">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full">
          <Eye className="w-6 h-6 text-primary" />
          <span className="font-semibold text-lg">Complete Guide to EyeAI</span>
        </div>
        
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">
          Welcome to EyeAI Documentation
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Your comprehensive guide to understanding how EyeAI empowers visually impaired users 
          with cutting-edge AI technology for independence and safety.
        </p>
      </section>

      {/* Our Vision Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">Our Vision</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <Card className="border-2 border-primary/20">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Empowerment</h3>
                <p className="text-muted-foreground">
                  Enabling visually impaired individuals to navigate and interact with their world independently.
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Innovation</h3>
                <p className="text-muted-foreground">
                  Leveraging AI and machine learning to create intelligent accessibility solutions.
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Safety</h3>
                <p className="text-muted-foreground">
                  Providing real-time alerts and emergency features to ensure user safety at all times.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-muted/50 rounded-lg">
              <p className="text-lg leading-relaxed">
                <strong className="text-primary">EyeAI</strong> is more than just an app—it's a companion for visually impaired individuals. 
                Our mission is to break down barriers and create a world where visual impairment doesn't limit 
                anyone's ability to explore, learn, work, and live independently. We combine artificial intelligence, 
                voice interaction, and haptic feedback to create an intuitive, accessible experience.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Core Principles Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">Core Principles</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Accessibility First
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Every feature is designed with accessibility in mind. Voice-first interaction, 
                high-contrast visuals, and haptic feedback ensure everyone can use EyeAI effectively.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-primary" />
                Mobile-First Design
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Built for smartphones, EyeAI goes wherever you go. All features work seamlessly 
                on mobile devices, making assistance available in your pocket.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Real-Time Processing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our AI processes information instantly, providing immediate feedback and guidance 
                when you need it most. No delays, just instant assistance.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                User-Centered Approach
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Designed with input from visually impaired users, ensuring every feature 
                addresses real-world needs and challenges.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Guide Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">Features Guide</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore each feature in detail to understand how EyeAI can help you in different situations
          </p>
        </div>

        {/* Obstacle Detection */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <ScanSearch className="w-8 h-8 text-primary" />
                  Obstacle Detection
                </CardTitle>
                <div className="flex gap-2">
                  <Badge>Real-Time Scanning</Badge>
                  <Badge variant="secondary">Voice Alerts</Badge>
                  <Badge variant="outline">Haptic Feedback</Badge>
                </div>
              </div>
              <Link href="/detect">
                <Button>Try Demo <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">What it does:</h4>
              <p className="text-muted-foreground">
                Uses your smartphone's camera to scan the environment and identify obstacles in your path. 
                The AI detects objects like potholes, construction barriers, low-hanging branches, wet surfaces, 
                and parked vehicles.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">How it works:</h4>
              <ol className="space-y-2 text-muted-foreground ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Point your phone's camera forward in the direction you're walking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>Tap the "Scan for Obstacles" button or use voice command "Detect obstacles"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>AI analyzes the image and identifies potential hazards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Receive voice alert with specific instructions (e.g., "Pothole 2 meters ahead, step right")</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">5.</span>
                  <span>Feel haptic vibration that intensifies as you get closer to obstacles</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Best use cases:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Walking on unfamiliar streets</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Navigating construction zones</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Avoiding outdoor hazards</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Exploring new environments</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Special Features:
              </h4>
              <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                <li>Distance estimation to obstacles</li>
                <li>Direction guidance (left, right, ahead)</li>
                <li>Multiple obstacle detection in one scan</li>
                <li>Continuous scanning mode (coming soon)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* GPS Navigation */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <Map className="w-8 h-8 text-primary" />
                  GPS Navigation
                </CardTitle>
                <div className="flex gap-2">
                  <Badge>Voice Guidance</Badge>
                  <Badge variant="secondary">Turn-by-Turn</Badge>
                  <Badge variant="outline">Haptic Directions</Badge>
                </div>
              </div>
              <Link href="/navigate">
                <Button>Try Demo <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">What it does:</h4>
              <p className="text-muted-foreground">
                Provides voice-guided turn-by-turn navigation to help you reach any destination. 
                Uses GPS technology combined with mapping services to calculate optimal routes 
                and provide clear, step-by-step directions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">How it works:</h4>
              <ol className="space-y-2 text-muted-foreground ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Say "Navigate to [destination]" or type your destination</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>EyeAI calculates the best route from your current location</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>Listen to detailed voice instructions for each turn and landmark</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Feel vibration patterns: short pulses for left turns, long pulses for right</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">5.</span>
                  <span>Receive confirmation when you arrive at your destination</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Best use cases:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Daily commute to work/school</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Visiting new places</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Finding nearby services</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Exploring your city</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Special Features:
              </h4>
              <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                <li>Landmark-based directions (e.g., "past the coffee shop")</li>
                <li>Distance announcements in meters or feet</li>
                <li>Street name pronunciation</li>
                <li>Alternative route suggestions</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Text Reading */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <FileText className="w-8 h-8 text-primary" />
                  Text Reading (OCR)
                </CardTitle>
                <div className="flex gap-2">
                  <Badge>Optical Recognition</Badge>
                  <Badge variant="secondary">Text-to-Speech</Badge>
                  <Badge variant="outline">Multi-Language</Badge>
                </div>
              </div>
              <Link href="/read">
                <Button>Try Demo <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">What it does:</h4>
              <p className="text-muted-foreground">
                Converts printed or written text into spoken words. Simply point your camera at any text, 
                and EyeAI will read it aloud. Works with documents, menus, signs, labels, books, and more.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">How it works:</h4>
              <ol className="space-y-2 text-muted-foreground ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Position your camera over the text you want to read</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>Tap "Scan Document" or say "Read text"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>AI performs optical character recognition (OCR) on the image</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Text is extracted and displayed on screen</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">5.</span>
                  <span>Text-to-speech reads the content aloud automatically</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Supported document types:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Restaurant menus</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Street signs and notices</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Product labels</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Books and magazines</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Medical prescriptions</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Letters and documents</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Special Features:
              </h4>
              <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                <li>Automatic text detection and framing assistance</li>
                <li>Multiple language support</li>
                <li>Save scanned text for later review</li>
                <li>Adjustable reading speed</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* AI Desktop Assistant */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <Bot className="w-8 h-8 text-primary" />
                  AI Desktop Assistant
                </CardTitle>
                <div className="flex gap-2">
                  <Badge>Voice Control</Badge>
                  <Badge variant="secondary">Multi-Language</Badge>
                  <Badge variant="outline">AI-Powered</Badge>
                </div>
              </div>
              <Link href="/assistant">
                <Button>Try Demo <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">What it does:</h4>
              <p className="text-muted-foreground">
                Control your entire computer using voice commands. Open applications, search the web, 
                create documents, manage files, and adjust system settings—all without touching your keyboard or mouse.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">How it works:</h4>
              <ol className="space-y-2 text-muted-foreground ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Speak your command in English, Hindi, or Urdu</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>AI processes your natural language request</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>System determines the appropriate action and parameters</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Action is executed on your computer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">5.</span>
                  <span>Receive spoken confirmation in your chosen language</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Available commands:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Open applications (Chrome, Word, etc.)</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Search Google or YouTube</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Create documents or emails</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Manage files and folders</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Control volume and WiFi</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Read screen content</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Supported Languages:
              </h4>
              <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                <li>English - Full command support</li>
                <li>Hindi (हिंदी) - Full command support</li>
                <li>Urdu (اردو) - Full command support</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Emergency SOS */}
        <Card className="border-l-4 border-l-destructive">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-3 text-3xl">
                  <Siren className="w-8 h-8 text-destructive" />
                  Emergency SOS
                </CardTitle>
                <div className="flex gap-2">
                  <Badge variant="destructive">Instant Alert</Badge>
                  <Badge variant="secondary">Location Sharing</Badge>
                  <Badge variant="outline">24/7 Ready</Badge>
                </div>
              </div>
              <Link href="/sos">
                <Button variant="destructive">Try Demo <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">What it does:</h4>
              <p className="text-muted-foreground">
                Instantly alert your trusted contacts and emergency services when you're in danger. 
                Shares your exact GPS location and sends pre-configured emergency messages with a single tap, 
                shake, or voice command.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">How it works:</h4>
              <ol className="space-y-2 text-muted-foreground ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">1.</span>
                  <span>Activate by tapping the SOS button, shaking device, or saying "Emergency help"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">2.</span>
                  <span>System immediately captures your GPS coordinates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">3.</span>
                  <span>Alert message is sent to all emergency contacts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">4.</span>
                  <span>Live location tracking is enabled</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">5.</span>
                  <span>Continuous emergency vibration pattern alerts nearby people</span>
                </li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Emergency scenarios:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Medical emergencies</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Personal safety concerns</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Lost or disoriented</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Accident or injury</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-destructive/5 rounded-lg border border-destructive/20">
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Shield className="w-5 h-5 text-destructive" />
                Safety Features:
              </h4>
              <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                <li>Multiple activation methods for quick access</li>
                <li>Automatic location updates every 30 seconds</li>
                <li>Customizable emergency contact list</li>
                <li>Direct integration with local emergency services</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* How to Get Started */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">How to Get Started</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-headline text-xl font-bold mb-2">Explore Demos</h3>
              <p className="text-muted-foreground">
                Try each feature with our interactive demos to understand how they work
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-headline text-xl font-bold mb-2">Watch Videos</h3>
              <p className="text-muted-foreground">
                View demo videos on each feature page to see EyeAI in action
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-headline text-xl font-bold mb-2">Start Using</h3>
              <p className="text-muted-foreground">
                Download the app and begin your journey to independence
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">Frequently Asked Questions</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Do I need internet connection to use EyeAI?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              Most features require an internet connection for AI processing and GPS navigation. 
              However, we're working on offline modes for basic obstacle detection and emergency SOS features.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Which smartphones are compatible with EyeAI?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              EyeAI works on both iOS (iPhone 8 and later) and Android (Android 8.0+) devices. 
              The app requires a camera, GPS, and microphone for full functionality.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Is my location data kept private?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              Yes! Your location data is only used for navigation and emergency features. 
              We never store or share your location without your explicit permission. 
              Emergency SOS only shares location with your pre-configured contacts.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                How accurate is the obstacle detection?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              Our AI-powered obstacle detection is highly accurate, trained on millions of images. 
              However, we always recommend using EyeAI as a supplement to traditional mobility aids like canes or guide dogs, 
              not as a replacement.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Can I use EyeAI in different languages?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              Yes! Currently, we support English, Hindi, and Urdu for voice commands and responses. 
              Text reading (OCR) supports multiple languages including English, Spanish, French, German, and more. 
              We're continuously adding more language support.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                How do I set up emergency contacts?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              During initial setup, you'll be prompted to add emergency contacts. You can also manage them 
              in Settings > Emergency Contacts. We recommend adding at least 2-3 trusted contacts who can 
              respond quickly in case of emergency.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Is EyeAI free to use?
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              EyeAI offers a free tier with all basic features. Premium features include continuous obstacle scanning, 
              advanced navigation with indoor mapping, and priority emergency response. We believe accessibility should 
              be available to everyone, so core features will always be free.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Technical Specifications */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-4xl font-bold">Technical Specifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>System Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Platform:</span>
                <span className="text-muted-foreground">iOS 14+ / Android 8.0+</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Storage:</span>
                <span className="text-muted-foreground">Minimum 100MB</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">RAM:</span>
                <span className="text-muted-foreground">Minimum 2GB</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Camera:</span>
                <span className="text-muted-foreground">Required</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold">GPS:</span>
                <span className="text-muted-foreground">Required</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Technology</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Object Detection:</span>
                <span className="text-muted-foreground">Computer Vision AI</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">OCR Engine:</span>
                <span className="text-muted-foreground">Deep Learning</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Voice Processing:</span>
                <span className="text-muted-foreground">Natural Language Processing</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Navigation:</span>
                <span className="text-muted-foreground">GPS + AI Routing</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold">Processing:</span>
                <span className="text-muted-foreground">Cloud + Edge Computing</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-6 py-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">
          Ready to Experience EyeAI?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Try our interactive demos now and discover how EyeAI can transform your daily life
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/detect">
            <Button size="lg" className="text-lg">
              Try Obstacle Detection
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Link href="/">
            <Button size="lg" variant="outline" className="text-lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

