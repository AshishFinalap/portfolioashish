"use client";

import { useState, useRef } from "react";
import Section from "./Section";
import { personalData } from "@/lib/data";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setLoading(true);
        try {
            // Note: User needs to replace these with their own EmailJS credentials
            // await emailjs.sendForm(
            //   'YOUR_SERVICE_ID',
            //   'YOUR_TEMPLATE_ID',
            //   formRef.current,
            //   'YOUR_PUBLIC_KEY'
            // );

            // Simulate for now
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSent(true);
            if (formRef.current) formRef.current.reset();
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Section id="contact">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                    <div className="h-1.5 w-12 bg-primary rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6">Let's talk about everything!</h3>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Don't like forms? Send me an email or find me on social media.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/5 text-primary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-muted-foreground">Email</div>
                                    <div className="font-semibold">{personalData.email}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/5 text-primary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-muted-foreground">Phone</div>
                                    <div className="font-semibold">{personalData.phone}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/5 text-primary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-sm text-muted-foreground">Location</div>
                                    <div className="font-semibold">{personalData.location}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="user_name"
                                placeholder="Name"
                                required
                                className="p-4 rounded-xl border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                            <input
                                type="email"
                                name="user_email"
                                placeholder="Email"
                                required
                                className="p-4 rounded-xl border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                        </div>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                            className="w-full p-4 rounded-xl border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                        <textarea
                            name="message"
                            placeholder="Message"
                            required
                            rows={5}
                            className="w-full p-4 rounded-xl border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                        ></textarea>

                        <button
                            type="submit"
                            disabled={loading || sent}
                            className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : sent ? (
                                "Message Sent!"
                            ) : (
                                <>
                                    <Send className="w-4 h-4" />
                                    Send Message
                                </>
                            )}
                        </button>
                        {sent && (
                            <p className="text-center text-sm text-green-500 font-medium">
                                Thank you! I'll get back to you soon.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </Section>
    );
}
