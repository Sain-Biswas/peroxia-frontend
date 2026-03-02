"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Users, Globe, TrendingUp } from "lucide-react";

const metrics = [
    {
        icon: Target,
        value: "92%",
        label: "Delivery Cadence",
        description: "On-time, on-scope project delivery",
        barWidth: "92%",
    },
    {
        icon: Users,
        value: "30+",
        label: "Active Clients",
        description: "Across AI, fintech, and SaaS verticals",
        barWidth: "75%",
    },
    {
        icon: Globe,
        value: "12",
        label: "Countries Served",
        description: "Global reach with focused execution",
        barWidth: "60%",
    },
    {
        icon: TrendingUp,
        value: "3x",
        label: "Growth Rate",
        description: "Year-over-year team and revenue growth",
        barWidth: "85%",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function About() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} id="about" className="section-padding relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
                style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
                aria-hidden="true"
            />

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-start"
                >
                    {/* Left: Text content */}
                    <div className="space-y-6">
                        <motion.p
                            variants={itemVariants}
                            className="text-xs uppercase tracking-[0.4em] text-accent-light font-medium"
                        >
                            About Peroxia
                        </motion.p>
                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight"
                        >
                            Product-led systems
                            <br />
                            <span className="gradient-text">built with clarity</span>
                        </motion.h2>
                        <motion.p
                            variants={itemVariants}
                            className="text-base md:text-lg text-text-secondary leading-relaxed max-w-lg"
                        >
                            We are a focused engineering company building AI systems, data platforms,
                            and internal tools that make intelligent products measurable, reliable,
                            and maintainable. We don&apos;t chase trends — we solve real problems with
                            discipline and long-term value.
                        </motion.p>
                        <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
                            {["AI Systems", "Data Platforms", "Custom Engineering"].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-accent-subtle text-accent-light"
                                >
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Metrics grid */}
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                        {metrics.map((metric) => {
                            const Icon = metric.icon;
                            return (
                                <motion.div
                                    key={metric.label}
                                    variants={itemVariants}
                                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                    className="glass-card rounded-2xl p-5 group cursor-default"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-9 h-9 rounded-lg bg-accent-subtle flex items-center justify-center">
                                            <Icon className="w-4 h-4 text-accent-light" />
                                        </div>
                                        <span className="text-2xl font-bold text-text-primary">{metric.value}</span>
                                    </div>
                                    <p className="text-sm font-semibold text-text-primary mb-1">{metric.label}</p>
                                    <p className="text-xs text-text-muted mb-3">{metric.description}</p>
                                    <div className="h-1 rounded-full bg-border overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full bg-gradient-to-r from-accent to-violet"
                                            initial={{ width: 0 }}
                                            animate={isInView ? { width: metric.barWidth } : { width: 0 }}
                                            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
