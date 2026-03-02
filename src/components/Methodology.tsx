"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, PenTool, Wrench, BarChart3 } from "lucide-react";

const steps = [
    {
        icon: Search,
        number: "01",
        title: "Deep Research",
        description:
            "We don't build solutions looking for problems. We spend weeks understanding the actual challenge, the market gap, the user pain.",
        outcome: "Market analysis, user research, technical feasibility",
    },
    {
        icon: PenTool,
        number: "02",
        title: "Product Design",
        description:
            "Architecture first. We design the system, the data model, the API structure before writing a single line of code.",
        outcome: "Technical spec, system architecture, UI/UX prototypes",
    },
    {
        icon: Wrench,
        number: "03",
        title: "Engineering",
        description:
            "Modern stack. Clean code. Automated testing. We build products that scale from day one, not technical debt disasters.",
        outcome: "Production-ready software, full test coverage, documentation",
    },
    {
        icon: BarChart3,
        number: "04",
        title: "Continuous Improvement",
        description:
            "Launch is the beginning, not the end. We monitor, measure, iterate, and improve based on real usage data.",
        outcome: "Analytics integration, user feedback loops, feature iteration",
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function Methodology() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} id="methodology" className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-bg-secondary/30" aria-hidden="true" />

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                    className="max-w-2xl mb-12 md:mb-16"
                >
                    <p className="text-xs uppercase tracking-[0.4em] text-accent-light font-medium mb-4">
                        Our Methodology
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                        How we <span className="gradient-text">deliver</span> results
                    </h2>
                    <p className="mt-4 text-base text-text-secondary max-w-xl">
                        A structured, transparent process that turns complex problems into
                        reliable, production-ready systems.
                    </p>
                </motion.div>

                {/* Steps grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid gap-5 md:grid-cols-2"
                >
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.number}
                                variants={itemVariants}
                                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                className="glass-card rounded-2xl p-6 md:p-8 group cursor-default relative overflow-hidden"
                            >
                                {/* Step number watermark */}
                                <div className="absolute top-4 right-6 text-6xl md:text-7xl font-black text-text-primary opacity-[0.04] select-none pointer-events-none">
                                    {step.number}
                                </div>

                                <div className="relative z-10">
                                    {/* Number badge */}
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-10 h-10 rounded-xl bg-accent-subtle flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                                            <Icon className="w-5 h-5 text-accent-light" />
                                        </div>
                                        <span className="text-sm font-bold text-accent-light">{step.number}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                                    <p className="text-sm text-text-secondary leading-relaxed mb-5">{step.description}</p>

                                    {/* Outcome pill */}
                                    <div className="px-4 py-2.5 rounded-xl bg-bg-primary/60 border border-border">
                                        <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1">
                                            Outcome
                                        </p>
                                        <p className="text-xs text-text-primary">{step.outcome}</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
