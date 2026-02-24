"use client";

import { motion } from "framer-motion";
import { personalData } from "@/lib/data";
import { FileText, Github, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8"
                    >
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-medium border border-primary/10 mb-4">
                            Available for Summer Internship 2024
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                            {personalData.name}
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 text-balance">
                            {personalData.summary.split(".")[0]}. {personalData.summary.split(".")[1]}.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <Link
                            href="/resume.pdf"
                            target="_blank"
                            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                        >
                            <FileText className="w-4 h-4" />
                            Download Resume
                        </Link>
                        <div className="flex items-center gap-3">
                            <Link
                                href={personalData.socials.github}
                                target="_blank"
                                className="p-3 rounded-full border hover:bg-muted transition-colors"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5" />
                            </Link>
                            <Link
                                href={personalData.socials.linkedin}
                                target="_blank"
                                className="p-3 rounded-full border hover:bg-muted transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
