"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion";

const SERVICES = ["Buying", "Selling", "Leasing", "Investments"];

export default function ContactForm() {
    const [service, setService] = useState("");
    return (
        <section id="contact-form" className="relative z-10 px-4 py-28 sm:px-6 md:py-36 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <Reveal>
                        <span className="eyebrow">Get in touch</span>
                    </Reveal>
                    <SplitText
                        text="Considering *Buying or Selling?*"
                        className="mt-6 font-display text-5xl leading-[1.02] text-bone md:text-6xl"
                    />
                    <Reveal delay={0.2}>
                        <p className="mt-8 max-w-md text-lg leading-relaxed text-white/55">
                            Have a question or ready to start your real estate journey? Fill out the form below and I&apos;ll get back to you as soon as possible.
                        </p>
                        <div className="mt-10 space-y-2 text-sm text-white/50">
                            <p>
                                <span className="text-gold">Call</span> · 905-409-4565
                            </p>
                            <p className="break-all">
                                <span className="text-gold">Email</span> · Danielclarke.realestate@gmail.com
                            </p>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.15} className="lg:col-span-7">
                    <form
                        action="https://formspree.io/f/mzzovlop"
                        method="POST"
                        className="glass space-y-6 rounded-[2rem] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:p-10"
                    >
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                    Full Name
                                </label>
                                <input type="text" name="name" id="name" required className="field" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                    Email Address
                                </label>
                                <input type="email" name="email" id="email" required className="field" placeholder="john@example.com" />
                            </div>
                        </div>

                        <fieldset>
                            <legend className="text-xs font-semibold uppercase tracking-widest text-white/50">I am interested in...</legend>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {SERVICES.map((s) => (
                                    <label
                                        key={s}
                                        className={`relative cursor-pointer rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 focus-within:ring-2 focus-within:ring-gold-light ${
                                            service === s ? "text-midnight" : "bg-white/[0.05] text-white/75 hover:text-bone"
                                        }`}
                                    >
                                        {service === s && (
                                            <motion.span layoutId="service-chip" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                                        )}
                                        <input type="radio" name="service" value={s} required checked={service === s} onChange={() => setService(s)} className="absolute inset-0 cursor-pointer opacity-0" />
                                        <span className="pointer-events-none relative">{s}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                Phone Number
                            </label>
                            <input type="tel" name="phone" id="phone" className="field" placeholder="(555) 123-4567" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                Message
                            </label>
                            <textarea
                                name="message"
                                id="message"
                                required
                                rows={5}
                                className="field resize-none"
                                placeholder="Please provide the following details: Property Type, # of Bedrooms, # of Bathrooms, Square Footage"
                            />
                        </div>

                        <button type="submit" className="btn-gold w-full !py-4">
                            Send Message
                            <Send className="h-4 w-4" />
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
