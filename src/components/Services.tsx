"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Database, Code2, Bot, ArrowUpRight } from "lucide-react";

const services = [
    {
        icon: Brain,
        title: "AI Systems & Agents",
        description:
            "Applied AI infrastructure for automation, decision support, and intelligent product experiences. We build agents that reason, act, and learn from real usage data.",
        tags: ["LLM Integration", "Agent Pipelines", "RAG Systems"],
        accent: "from-blue-500 to-cyan-400",
    },
    {
        icon: Database,
        title: "Data Platforms",
        description:
            "Reliable data pipelines, observability layers, and scalable analytics foundations. From ingestion to insight, we make your data work for you.",
        tags: ["ETL Pipelines", "Real-time Analytics", "Data Warehousing"],
        accent: "from-violet-500 to-purple-400",
    },
    {
        icon: Code2,
        title: "Custom Engineering",
        description:
            "Purpose-built software for internal operations, workflows, and client-facing tools. Clean code, modern stack, and production-ready from day one.",
        tags: ["Full-Stack Apps", "Internal Tools", "API Design"],
        accent: "from-emerald-500 to-teal-400",
    },
    {
        icon: Bot,
        title: "Robotic OS & IoT",
        description:
            "Next-gen operating systems for robotics and IoT devices. We engineer the software layer that makes hardware intelligent and responsive.",
        tags: ["Embedded Systems", "Edge Computing", "Sensor Fusion"],
        accent: "from-amber-500 to-orange-400",
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function Services() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} id="services" className="section-padding relative">
            {/* Background glow */}
            <div
                className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]"
                style={{ background: "radial-gradient(circle, var(--violet), transparent 70%)" }}
                aria-hidden="true"
            />

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                    className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
                >
                    <p className="text-xs uppercase tracking-[0.4em] text-accent-light font-medium mb-4">
                        Our Services
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                        Focused capabilities for{" "}
                        <span className="gradient-text">AI-first</span> products
                    </h2>
                    <p className="mt-4 text-base text-text-secondary max-w-xl mx-auto">
                        We focus on systems that solve real problems with discipline and long-term value.
                    </p>
                </motion.div>

                {/* Service cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid gap-5 md:grid-cols-2"
                >
                    {services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.title}
                                variants={cardVariants}
                                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                className="glass-card glow-border rounded-2xl p-6 md:p-8 group cursor-default"
                            >
                                <div className="flex items-start justify-between mb-5">
                                    <div
                                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center shadow-lg`}
                                    >
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                    <motion.div
                                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        whileHover={{ rotate: 45 }}
                                    >
                                        <ArrowUpRight className="w-5 h-5 text-text-muted" />
                                    </motion.div>
                                </div>

                                <h3 className="text-xl font-bold text-text-primary mb-3">{service.title}</h3>
                                <p className="text-sm text-text-secondary leading-relaxed mb-5">
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {service.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 rounded-full text-[11px] font-medium border border-border text-text-muted bg-bg-primary/50"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
