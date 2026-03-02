"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const orbsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.fromTo(
                badgeRef.current,
                { y: 30, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, duration: 0.7 }
            )
                .fromTo(
                    headingRef.current,
                    { y: 60, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    "-=0.4"
                )
                .fromTo(
                    subRef.current,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    "-=0.5"
                )
                .fromTo(
                    ctaRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6 },
                    "-=0.4"
                )
                .fromTo(
                    statsRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6 },
                    "-=0.3"
                );

            // Parallax orbs on scroll
            if (orbsRef.current) {
                const orbs = orbsRef.current.querySelectorAll(".orb");
                orbs.forEach((orb, i) => {
                    gsap.to(orb, {
                        y: (i + 1) * -60,
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1.5,
                        },
                    });
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const stats = [
        { value: "99.2%", label: "Uptime" },
        { value: "40+", label: "Projects Delivered" },
        { value: "3x", label: "Faster Deployment" },
        { value: "24/7", label: "Support" },
    ];

    return (
        <section
            ref={sectionRef}
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden pt-20 md:pt-0"
        >
            {/* Background Orbs */}
            <div ref={orbsRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div
                    className="orb absolute top-[10%] left-[15%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)",
                        animation: "glow-pulse 6s ease-in-out infinite",
                    }}
                />
                <div
                    className="orb absolute bottom-[10%] right-[10%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)",
                        animation: "glow-pulse 8s ease-in-out infinite 2s",
                    }}
                />
                <div
                    className="orb absolute top-[50%] right-[30%] w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)",
                        animation: "glow-pulse 7s ease-in-out infinite 4s",
                    }}
                />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div ref={badgeRef} className="opacity-0 mb-6 md:mb-8">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-accent bg-accent-subtle text-xs font-medium text-accent-light tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            Building the future of intelligent systems
                        </span>
                    </div>

                    {/* Heading */}
                    <h1
                        ref={headingRef}
                        className="opacity-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
                    >
                        Engineering{" "}
                        <span className="gradient-text">AI-powered</span>
                        <br className="hidden sm:block" />
                        {" "}systems that{" "}
                        <span className="gradient-text">deliver</span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        ref={subRef}
                        className="opacity-0 mt-5 md:mt-8 text-base md:text-lg lg:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed"
                    >
                        We design and engineer AI systems, data platforms, and intelligent tools
                        that make products measurable, reliable, and production-ready.
                    </p>

                    {/* CTA Buttons */}
                    <div ref={ctaRef} className="opacity-0 mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.a
                            href="#services"
                            className="btn-primary w-full sm:w-auto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <span className="flex items-center gap-2">
                                Explore Services
                                <ArrowRight className="w-4 h-4" />
                            </span>
                        </motion.a>
                        <motion.a
                            href="#about"
                            className="btn-outline w-full sm:w-auto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Play className="w-4 h-4" />
                            Learn More
                        </motion.a>
                    </div>

                    {/* Stats */}
                    <div
                        ref={statsRef}
                        className="opacity-0 mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto"
                    >
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                className="text-center"
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.2 }}
                            >
                                <p className="text-2xl md:text-3xl font-bold text-text-primary">{stat.value}</p>
                                <p className="mt-1 text-xs md:text-sm text-text-muted">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
        </section>
    );
}
