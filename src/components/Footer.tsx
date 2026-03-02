"use client";

import { motion } from "framer-motion";
import { Zap, Github, Twitter, Linkedin, Mail, ArrowUp } from "lucide-react";

const footerLinks = {
    Product: [
        { label: "AI Systems", href: "#services" },
        { label: "Data Platforms", href: "#services" },
        { label: "Custom Engineering", href: "#services" },
        { label: "Robotics OS", href: "#services" },
    ],
    Company: [
        { label: "About", href: "#about" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact", href: "#contact" },
    ],
    Resources: [
        { label: "Documentation", href: "#" },
        { label: "Case Studies", href: "#" },
        { label: "API Reference", href: "#" },
        { label: "Status", href: "#" },
    ],
};

const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hello@peroxia.tech", label: "Email" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative border-t border-border">
            <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
                {/* Top row */}
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                    {/* Brand column */}
                    <div className="lg:col-span-2 space-y-5">
                        <a href="#" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-violet flex items-center justify-center">
                                <Zap className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-lg font-bold text-text-primary tracking-tight">Peroxia</span>
                        </a>
                        <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
                            Building trusted AI systems, data platforms, and intelligent products for the
                            modern enterprise. Engineering clarity at every layer.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    whileHover={{ y: -3 }}
                                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-accent-light hover:border-border-hover transition-colors duration-300"
                                >
                                    <Icon className="w-4 h-4" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-xs uppercase tracking-[0.3em] text-text-muted font-semibold mb-4">
                                {category}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-300"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-text-muted">
                        &copy; {new Date().getFullYear()} Peroxia Technologies. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6 text-xs text-text-muted">
                        <a href="#" className="hover:text-text-primary transition-colors">Privacy</a>
                        <a href="#" className="hover:text-text-primary transition-colors">Terms</a>
                        <a href="#" className="hover:text-text-primary transition-colors">Cookies</a>
                    </div>

                    {/* Back to top */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-accent-light hover:border-border-hover transition-colors duration-300"
                        aria-label="Back to top"
                    >
                        <ArrowUp className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
