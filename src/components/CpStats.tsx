"use client";

import Section from "./Section";
import { personalData } from "@/lib/data";
import { Code2, BarChart3, Binary } from "lucide-react";

export default function CpStats() {
    const stats = [
        {
            label: "Codeforces Rating",
            value: personalData.cpStats.codeforces,
            icon: Code2,
            sub: "Specialist / Pupil",
        },
        {
            label: "CodeChef Rank",
            value: personalData.cpStats.codechef.split(" ")[0],
            icon: BarChart3,
            sub: "Global Ranking",
        },
        {
            label: "Problems Solved",
            value: personalData.cpStats.problemsSolved,
            icon: Binary,
            sub: "LeetCode, CF, CC",
        },
    ];

    return (
        <Section>
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-2xl font-bold mb-4">Competitive Programming</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.label}
                                className="p-8 rounded-3xl border bg-gradient-to-br from-card to-muted/50 text-center flex flex-col items-center group hover:border-primary transition-all duration-300"
                            >
                                <div className="mb-4 p-3 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                                <div className="text-sm font-semibold uppercase tracking-wider text-primary/70 mb-2">
                                    {stat.label}
                                </div>
                                <div className="text-xs text-muted-foreground">{stat.sub}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
