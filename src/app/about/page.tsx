import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Eye } from "lucide-react";
import Image from "next/image";

const teamMembers = [
    {
        name: "Dr. Evelyn Reed",
        role: "Founder & Lead AI Researcher",
        bio: "With a Ph.D. in Computer Vision and a passion for assistive technology, Dr. Reed leads the charge in developing EyeAI's core intelligence.",
        image: "https://picsum.photos/seed/201/200/200"
    },
    {
        name: "Alex Chen",
        role: "Lead Software Engineer",
        bio: "Alex architected and built the robust, scalable mobile application that brings EyeAI's power to users' hands, focusing on performance and accessibility.",
        image: "https://picsum.photos/seed/202/200/200"
    },
    {
        name: "Maria Garcia",
        role: "UX/UI & Accessibility Lead",
        bio: "Maria ensures that every aspect of EyeAI is intuitive, user-friendly, and fully accessible, conducting extensive research with the visually impaired community.",
        image: "https://picsum.photos/seed/203/200/200"
    },
];


export default function AboutPage() {
    return (
        <div className="flex flex-col items-center gap-16 w-full max-w-5xl mx-auto">
            <section className="text-center">
                <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-4">About EyeAI</h1>
                <p className="text-xl md:text-2xl text-muted-foreground">
                    Pioneering a new era of independence for the visually impaired.
                </p>
            </section>

            <section className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                    <h2 className="font-headline text-4xl font-bold flex items-center gap-3"><Target /> Our Mission</h2>
                    <p className="text-lg text-muted-foreground">
                        Our mission is to harness the power of artificial intelligence to create a world where visual impairment is no longer a barrier to independence. We are dedicated to building intuitive, reliable, and life-changing technology that empowers our users to navigate their environment, access information, and connect with the world around them safely and confidently.
                    </p>
                </div>
                <div>
                     <Image src="https://picsum.photos/seed/204/600/400" alt="Team working on EyeAI" width={600} height={400} className="rounded-lg shadow-md" data-ai-hint="team working" />
                </div>
            </section>

             <section className="grid md:grid-cols-2 gap-8 items-center">
                 <div className="order-last md:order-first">
                     <Image src="https://picsum.photos/seed/205/600/400" alt="Vision of the future" width={600} height={400} className="rounded-lg shadow-md" data-ai-hint="futuristic technology" />
                </div>
                <div className="space-y-4">
                    <h2 className="font-headline text-4xl font-bold flex items-center gap-3"><Eye /> Our Vision</h2>
                    <p className="text-lg text-muted-foreground">
                        We envision a future where technology seamlessly integrates with daily life, providing a constant, reliable companion for those with visual impairments. We strive to be at the forefront of innovation in assistive AI, continuously learning and evolving our solutions to meet the real-world needs of our community, ultimately fostering a more inclusive and accessible society for all.
                    </p>
                </div>
            </section>

            <section className="w-full">
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12 flex items-center justify-center gap-4"><Users /> Meet the Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {teamMembers.map(member => (
                        <Card key={member.name} className="text-center">
                            <CardContent className="pt-6">
                                <Image src={member.image} alt={member.name} width={128} height={128} className="rounded-full mx-auto mb-4" />
                                <CardTitle className="text-xl mb-1">{member.name}</CardTitle>
                                <p className="text-primary font-bold mb-2">{member.role}</p>
                                <p className="text-sm text-muted-foreground">{member.bio}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
