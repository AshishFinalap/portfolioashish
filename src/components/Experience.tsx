"use client";

import Section from "./Section";
import { personalData } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <Section id="experience" className="bg-muted/30">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Work Experience</h2>
                    <div className="h-1.5 w-12 bg-primary rounded-full" />
                </div>

                <div className="space-y-12">
                    {personalData.experience.map((exp, index) => (
                        <div key={index} className="relative pl-8 border-l-2 border-primary/20">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                            <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4">
                                <h3 className="text-xl font-bold">{exp.role}</h3>
                                <span className="text-sm font-medium text-muted-foreground">{exp.duration}</span>
                            </div>

                            <div className="flex items-center gap-2 text-primary font-medium mb-4">
                                <Briefcase className="w-4 h-4" />
                                <span>{exp.company}</span>
                            </div>

                            <ul className="space-y-2">
                                {exp.description.map((desc, i) => (
                                    <li key={i} className="text-muted-foreground flex gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                                        <span>{desc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
