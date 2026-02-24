"use client";

import Section from "./Section";
import { personalData } from "@/lib/data";

export default function Skills() {
    const skillCategories = [
        { name: "Programming", skills: personalData.skills.programming },
        { name: "Core CS", skills: personalData.skills.core },
        { name: "Backend & Systems", skills: personalData.skills.backend },
        { name: "Databases", skills: personalData.skills.databases },
        { name: "DevOps", skills: personalData.skills.devops },
        { name: "Software Engineering", skills: personalData.skills.softwareEngineering },
    ];

    return (
        <Section id="skills">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">Technical Expertise</h2>
                    <div className="h-1.5 w-12 bg-primary rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillCategories.map((category) => (
                        <div key={category.name} className="p-6 rounded-2xl border bg-card/50">
                            <h3 className="text-lg font-semibold mb-4 text-primary">{category.name}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 text-sm rounded-md bg-secondary text-secondary-foreground border border-transparent hover:border-primary/20 transition-all font-medium"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
