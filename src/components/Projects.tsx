"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight, Server, ShieldCheck, Zap } from "lucide-react";

const Projects = () => {
    const featuredProject = {
        title: "FixGo",
        subtitle: "Smart Household Worker Booking Platform",
        problem: "Traditional household service booking is fragmented, opaque, and inefficient for both customers and workers.",
        solution: "A centralized, intelligent ecosystem that uses automated matching and a streamlined interface to connect users with verified professionals.",
        features: [
            { name: "Real-time Booking", icon: <Zap size={18} /> },
            { name: "AI Matching", icon: <ShieldCheck size={18} /> },
            { name: "Secure Payments", icon: <Server size={18} /> },
        ],
        tech: ["Next.js", "Tailwind CSS", "SQL", "n8n"],
        impact: "Established a scalable, low-friction model for service marketplaces.",
        image: "/images/fixgo-preview.jpg" // Placeholder path
    };

    return (
        <section id="projects" className="py-24 bg-slate-950/30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="space-y-4">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Featured <span className="text-primary">Execution</span></h2>
                        <p className="text-secondary max-w-xl">
                            Showcasing my capability to build scalable, AI-powered solutions that solve real-world problems.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                        View All Archives <ArrowRight size={20} />
                    </button>
                </div>

                {/* Featured Project Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="glass rounded-3xl overflow-hidden group"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Project Info */}
                        <div className="p-8 md:p-12 space-y-8">
                            <div className="space-y-2">
                                <span className="text-xs font-bold text-primary uppercase tracking-widest">Case Study</span>
                                <h3 className="text-3xl md:text-4xl font-extrabold">{featuredProject.title}</h3>
                                <p className="text-secondary font-medium italic">{featuredProject.subtitle}</p>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <h4 className="text-sm font-bold text-white uppercase tracking-tight">The Problem</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{featuredProject.problem}</p>
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-sm font-bold text-white uppercase tracking-tight">The Solution</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{featuredProject.solution}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {featuredProject.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 glass rounded-xl border-white/5 bg-white/5">
                                        <span className="text-primary">{feature.icon}</span>
                                        <span className="text-xs font-bold text-slate-300">{feature.name}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-4">
                                {featuredProject.tech.map((t) => (
                                    <span key={t} className="px-3 py-1 bg-primary/10 rounded-lg text-[10px] font-black text-primary uppercase tracking-tighter">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-6 pt-6">
                                <a
                                    href="https://github.com/thinkavi07/fix_go"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 font-bold text-sm hover:text-primary transition-colors"
                                >
                                    <Github size={18} /> Source Code
                                </a>
                            </div>
                        </div>

                        {/* Project Visualization */}
                        <a
                            href="https://fixzgo.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group-hover:scale-105 transition-transform duration-700 min-h-[300px] lg:min-h-full overflow-hidden bg-slate-900 flex items-center justify-center cursor-pointer"
                        >
                            <img
                                src="/images/project.png"
                                alt="FixGo Project Preview"
                                className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
                            {/* Impact Badge */}
                            <div className="absolute bottom-6 right-6 glass p-4 rounded-2xl max-w-[200px]">
                                <p className="text-[10px] text-primary font-black uppercase mb-1">Impact</p>
                                <p className="text-xs text-slate-300 font-medium">{featuredProject.impact}</p>
                            </div>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
