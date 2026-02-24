"use client";

import Section from "./Section";
import { personalData } from "@/lib/data";
import { Trophy, Star, Award, Code2, Users } from "lucide-react";

export default function Achievements() {
    const iconMap = [Trophy, Star, Award, Code2, Users];

    return (
        <Section id="achievements" className="bg-muted/30">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Milestones & Achievements</h2>
                    <div className="h-1.5 w-12 bg-primary rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {personalData.achievements.map((achievement, index) => {
                        const Icon = iconMap[index % iconMap.length];
                        return (
                            <div
                                key={index}
                                className="flex items-start gap-4 p-6 rounded-2xl border bg-card/60 hover:bg-card transition-colors group"
                            >
                                <div className="mt-1 p-2 rounded-lg bg-primary/5 text-primary group-hover:scale-110 transition-transform">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <p className="text-lg font-medium leading-tight">{achievement}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
