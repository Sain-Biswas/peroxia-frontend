"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    Shield,
    Gauge,
    Layers,
    Cpu,
    Lock,
    BarChart3,
    Workflow,
    Sparkles,
} from "lucide-react";

const features = [
    {
        icon: Shield,
        title: "Production-Grade Security",
        description: "End-to-end encryption, SOC 2 compliance, and zero-trust architecture from the ground up.",
    },
    {
        icon: Gauge,
        title: "Blazing Performance",
        description: "Sub-100ms response times with intelligent caching, edge computing, and optimized data flows.",
    },
    {
        icon: Layers,
        title: "Modular Architecture",
        description: "Composable microservices and clean APIs designed for independent scaling and rapid iteration.",
    },
    {
        icon: Cpu,
        title: "Edge-Ready AI",
        description: "Models optimized for edge deployment — low latency inference directly at the point of need.",
    },
    {
        icon: Lock,
        title: "Data Privacy First",
        description: "Full data sovereignty with on-premise and hybrid deployment options. Your data stays yours.",
    },
    {
        icon: BarChart3,
        title: "Real-Time Observability",
        description: "Built-in monitoring, alerting, and analytics dashboards for complete system visibility.",
    },
    {
        icon: Workflow,
        title: "Seamless Integrations",
        description: "REST and GraphQL APIs, webhooks, and pre-built connectors for your existing tool stack.",
    },
    {
        icon: Sparkles,
        title: "Continuous Improvement",
        description: "Automated model retraining, A/B testing frameworks, and feedback loops for constant evolution.",
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function Features() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} id="features" className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-bg-secondary/50" aria-hidden="true" />
            <div
                className="absolute bottom-0 left-[20%] w-[500px] h-[500px] rounded-full opacity-[0.04]"
                style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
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
                        Why Choose Us
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                        Built for <span className="gradient-text">reliability</span> at every layer
                    </h2>
                    <p className="mt-4 text-base text-text-secondary max-w-xl mx-auto">
                        Every system we build is designed with production readiness, security, and
                        long-term maintainability at its core.
                    </p>
                </motion.div>

                {/* Feature grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                variants={itemVariants}
                                whileHover={{
                                    y: -6,
                                    transition: { duration: 0.25 },
                                }}
                                className="glass-card rounded-2xl p-5 md:p-6 group cursor-default relative overflow-hidden"
                            >
                                {/* Hover glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="relative z-10">
                                    <div className="w-10 h-10 rounded-xl bg-accent-subtle flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                                        <Icon className="w-5 h-5 text-accent-light group-hover:scale-110 transition-transform duration-300" />
                                    </div>
                                    <h3 className="text-sm font-bold text-text-primary mb-2">{feature.title}</h3>
                                    <p className="text-xs text-text-muted leading-relaxed">{feature.description}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
