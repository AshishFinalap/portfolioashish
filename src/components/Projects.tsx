"use client";

import Section from "./Section";
import { personalData } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Projects() {
    return (
        <Section id="projects">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
                    <div className="h-1.5 w-12 bg-primary rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {personalData.projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            whileHover={{ y: -5 }}
                            className="group flex flex-col h-full rounded-2xl border bg-card/40 overflow-hidden transition-all hover:shadow-xl hover:border-primary/20"
                        >
                            <div className="p-6 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                        <ExternalLink className="w-5 h-5" />
                                    </div>
                                    <Link
                                        href={project.github}
                                        target="_blank"
                                        className="p-2 rounded-full hover:bg-muted transition-colors"
                                    >
                                        <Github className="w-5 h-5" />
                                    </Link>
                                </div>

                                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-primary/70 font-medium mb-4">{project.subtitle}</p>
                                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-primary/10">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/80"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
