"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

export default function CTASection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const words = ["Build", "something", "extraordinary", "with", "us"];

    return (
        <section ref={ref} id="contact" className="section-padding relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0" aria-hidden="true">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(59,130,246,0.08), transparent 60%)",
                    }}
                />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(124,58,237,0.06), transparent 60%)",
                    }}
                />
                {/* Animated ring */}
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-accent/10"
                    style={{ animation: "spin-slow 40s linear infinite" }}
                />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[700px] md:h-[700px] rounded-full border border-violet/5"
                    style={{ animation: "spin-slow 60s linear infinite reverse" }}
                />
            </div>

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Icon */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5, ease: "backOut" }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-violet mb-8"
                    >
                        <Rocket className="w-7 h-7 text-white" />
                    </motion.div>

                    {/* Word-by-word heading */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight flex flex-wrap items-center justify-center gap-x-3 md:gap-x-4">
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    duration: 0.4,
                                    delay: i * 0.1,
                                    ease: [0.22, 1, 0.36, 1] as const,
                                }}
                                className={word === "extraordinary" ? "gradient-text" : "text-text-primary"}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.6 }}
                        className="mt-6 text-base md:text-lg text-text-secondary max-w-xl mx-auto leading-relaxed"
                    >
                        Whether you&apos;re building AI systems, data platforms, or need a reliable engineering
                        partner — we&apos;d love to start a conversation.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.75 }}
                        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <motion.a
                            href="mailto:hello@peroxia.tech"
                            className="btn-primary w-full sm:w-auto text-base px-8 py-4"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59,130,246,0.3)" }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <span className="flex items-center gap-2">
                                Start a Conversation
                                <ArrowRight className="w-5 h-5" />
                            </span>
                        </motion.a>
                        <motion.a
                            href="#services"
                            className="btn-outline w-full sm:w-auto text-base px-8 py-4"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            View Our Work
                        </motion.a>
                    </motion.div>

                    {/* Trust indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.9 }}
                        className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-text-muted"
                    >
                        <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Available for new projects
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            Response within 24 hours
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet" />
                            NDA-ready
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
