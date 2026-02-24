import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import CpStats from "@/components/CpStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { personalData } from "@/lib/data";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <Hero />

      <Section id="about">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">About Me</h2>
            <div className="h-1.5 w-12 bg-primary rounded-full" />
          </div>
          <div className="prose prose-lg dark:prose-invert max-w-none text-center">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {personalData.summary}
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="p-6 rounded-2xl border bg-card/40">
                <h3 className="text-xl font-bold mb-4">Education</h3>
                <div className="space-y-6">
                  {personalData.education.map((edu, idx) => (
                    <div key={idx}>
                      <div className="font-bold">{edu.institution}</div>
                      <div className="text-sm text-primary font-medium">{edu.degree}</div>
                      <div className="text-xs text-muted-foreground mb-1">{edu.duration}</div>
                      <div className="text-sm">{edu.details}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 rounded-2xl border bg-card/40">
                <h3 className="text-xl font-bold mb-4">Personal Info</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Location</div>
                    <div className="font-medium">{personalData.location}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Languages</div>
                    <div className="font-medium">{personalData.languages.join(", ")}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-muted-foreground">Interests</div>
                    <div className="font-medium">{personalData.interests.join(", ")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Skills />

      <Experience />

      <Projects />

      <Achievements />

      <CpStats />

      <Contact />

      <Footer />
    </main>
  );
}
