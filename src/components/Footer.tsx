import { personalData } from "@/lib/data";
import { Github, Linkedin, Code2 } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-12 border-t">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <Link href="/" className="text-2xl font-bold tracking-tighter mb-2 block">
                            AT.
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Built with Next.js, Tailwind CSS & Framer Motion.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link
                            href={personalData.socials.github}
                            target="_blank"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </Link>
                        <Link
                            href={personalData.socials.linkedin}
                            target="_blank"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Linkedin className="w-5 h-5" />
                        </Link>
                        <Link
                            href={personalData.socials.codeforces}
                            target="_blank"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <Code2 className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} {personalData.name}. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
