"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Chen",
        role: "CTO, DataFlow Inc.",
        quote:
            "Peroxia transformed our entire data pipeline. Their AI systems reduced our processing time by 70% and gave us visibility we never had before.",
        rating: 5,
    },
    {
        name: "Marcus Wright",
        role: "VP Engineering, NovaTech",
        quote:
            "The team's engineering discipline is exceptional. They delivered a production-ready system weeks ahead of schedule with zero critical bugs.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        role: "Head of Product, Lumina AI",
        quote:
            "Working with Peroxia felt like having a senior engineering team embedded in our company. Their architecture decisions were spot-on.",
        rating: 5,
    },
    {
        name: "James Rodriguez",
        role: "Founder, ScaleOps",
        quote:
            "They didn't just build what we asked for — they challenged our assumptions and delivered something better. True engineering partners.",
        rating: 5,
    },
    {
        name: "Elena Volkov",
        role: "Director of AI, QuantumLeap",
        quote:
            "Peroxia's AI agent architecture is the most elegant solution we've seen. Clean, maintainable, and incredibly performant in production.",
        rating: 5,
    },
    {
        name: "David Park",
        role: "COO, StreamLine Systems",
        quote:
            "From CRM to internal tools, every system Peroxia built for us just works. Their attention to reliability and user experience is unmatched.",
        rating: 5,
    },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
    return (
        <div className="glass-card rounded-2xl p-6 w-[340px] sm:w-[380px] flex-shrink-0 group cursor-default select-none">
            {/* Quote icon */}
            <Quote className="w-8 h-8 text-accent/30 mb-4" />

            {/* Quote text */}
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Rating */}
            <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
            </div>

            {/* Author */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-violet flex items-center justify-center text-white text-sm font-bold">
                    {testimonial.name.charAt(0)}
                </div>
                <div>
                    <p className="text-sm font-semibold text-text-primary">{testimonial.name}</p>
                    <p className="text-xs text-text-muted">{testimonial.role}</p>
                </div>
            </div>
        </div>
    );
}

export default function Testimonials() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    // Duplicate the testimonials for seamless loop
    const doubledTestimonials = [...testimonials, ...testimonials];

    return (
        <section ref={ref} id="testimonials" className="section-padding relative overflow-hidden">
            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 mb-12 md:mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <p className="text-xs uppercase tracking-[0.4em] text-accent-light font-medium mb-4">
                        Testimonials
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                        Trusted by <span className="gradient-text">industry leaders</span>
                    </h2>
                    <p className="mt-4 text-base text-text-secondary max-w-xl mx-auto">
                        Hear from the teams who have partnered with us to build production-grade systems.
                    </p>
                </motion.div>
            </div>

            {/* Marquee — Row 1 (left → right) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="marquee-container mb-5"
            >
                <div className="marquee-track">
                    {doubledTestimonials.map((t, i) => (
                        <TestimonialCard key={`row1-${i}`} testimonial={t} />
                    ))}
                </div>
            </motion.div>

            {/* Marquee — Row 2 (right → left, reversed) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="marquee-container"
            >
                <div
                    className="marquee-track"
                    style={{ animationDirection: "reverse", animationDuration: "40s" }}
                >
                    {[...doubledTestimonials].reverse().map((t, i) => (
                        <TestimonialCard key={`row2-${i}`} testimonial={t} />
                    ))}
                </div>
            </motion.div>

            {/* Edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-bg-primary to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-bg-primary to-transparent z-20 pointer-events-none" />
        </section>
    );
}
