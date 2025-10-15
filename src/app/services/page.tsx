import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScanSearch, Map, FileText, Siren } from 'lucide-react';
import Image from "next/image";

const services = [
  {
    id: "obstacle-detection",
    name: "Obstacle Detection",
    icon: <ScanSearch className="h-12 w-12 text-primary" />,
    description: "Move through your environment with an unprecedented level of safety. Our advanced obstacle detection system uses your phone's camera to identify potential hazards in real-time. Whether it's a curb, a low-hanging branch, a piece of furniture, or an unexpected pothole, EyeAI provides timely audio and haptic feedback to help you navigate around it. The system is designed to be highly responsive, giving you clear, actionable instructions to ensure a safer journey, both indoors and outdoors.",
    image: "https://images.unsplash.com/photo-1517315809836-9b8593883a84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzdHJlZXQlMjBvYnN0YWNsZXxlbnwwfHx8fDE3NTk1MTI5OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "street obstacle",
    link: "/detect"
  },
  {
    id: "navigation",
    name: "GPS Navigation",
    icon: <Map className="h-12 w-12 text-primary" />,
    description: "Discover new places and travel with confidence. EyeAI's GPS navigation is more than just a map; it's a fully-fledged, voice-guided assistant designed for pedestrians. Simply state your destination, and receive clear, step-by-step instructions that guide you through your route. Our system provides detailed information about turns, street names, and distances, with haptic feedback to signal upcoming maneuvers. It's the perfect tool for commuting, running errands, or exploring a new city.",
    image: "https://images.unsplash.com/photo-1528746903233-15c545b63467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbmF2aWdhdGlvbnxlbnwwfHx8fDE3NTk1MTMwODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "smartphone navigation",
    link: "/navigate"
  },
  {
    id: "read-text",
    name: "Text Reading (OCR)",
    icon: <FileText className="h-12 w-12 text-primary" />,
    description: "The printed world is now at your fingertips. With our powerful Optical Character Recognition (OCR) technology, EyeAI can read text from almost any surface. Point your camera at a restaurant menu, a page in a book, a street sign, or the label on a package, and the app will instantly convert the text to speech. This feature empowers you to access information independently, making everyday tasks like grocery shopping and reading your mail simpler and more accessible than ever before.",
    image: "https://images.unsplash.com/photo-1519682337058-22a7f7b73b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyZWFkaW5nJTIwYm9va3xlbnwwfHx8fDE3NTk1MTMxMjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "reading book",
    link: "/read"
  },
  {
    id: "sos",
    name: "Emergency SOS",
    icon: <Siren className="h-12 w-12 text-primary" />,
    description: "Your safety is our top priority. The Emergency SOS feature is a simple yet powerful tool that provides an extra layer of security. With a single, easily accessible button, you can instantly send an alert to a pre-selected list of emergency contacts. The alert includes your precise GPS location, allowing your loved ones to find you quickly. For situations where you feel unsafe or require immediate assistance, EyeAI's SOS feature provides peace of mind for both you and your family.",
    image: "https://images.unsplash.com/photo-1612280214394-a3f7a1f5f35a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBhbGVydHxlbnwwfHx8fDE3NTk1MTMxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "emergency alert",
    link: "/sos"
  },
];


export default function ServicesPage() {
    return (
        <div className="flex flex-col items-center gap-16 w-full max-w-5xl mx-auto">
             <section className="text-center">
                <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-4">Our Features</h1>
                <p className="text-xl md:text-2xl text-muted-foreground">
                    Discover how EyeAI's intelligent features are designed to enhance your daily life.
                </p>
            </section>
            
            <div className="space-y-20">
            {services.map((service, index) => (
                <section key={service.id} id={service.id} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div className={`space-y-4 ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                        <div className="flex items-center gap-4">
                            {service.icon}
                            <h2 className="font-headline text-4xl font-bold">{service.name}</h2>
                        </div>
                        <p className="text-lg text-muted-foreground">{service.description}</p>
                    </div>
                    <div>
                        <Image 
                            src={service.image} 
                            alt={service.name} 
                            width={600} 
                            height={450} 
                            className="rounded-lg shadow-md aspect-[4/3] object-cover"
                            data-ai-hint={service.imageHint}
                        />
                    </div>
                </section>
            ))}
            </div>
        </div>
    );
}
