"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code } from "lucide-react";

const About = () => {
    const timeline = [
        {
            role: "Freelancer",
            company: "Self-Employed",
            period: "Jan 2026 – Present",
            description: "Solving complex business challenges through custom AI workflows and full-stack development.",
            icon: <Briefcase className="text-primary" size={20} />,
        },
        {
            role: "Web Development Intern",
            company: "Elevate Labs",
            period: "Oct – Dec 2025",
            description: "Optimized performance and refined interactive features for high-traffic web applications.",
            icon: <Code className="text-primary" size={20} />,
        },
        {
            role: "Front End Designer",
            company: "Startup Focus",
            period: "Jan – May 2025",
            description: "Mastered the art of visual storytelling and user-centric UI/UX design.",
            icon: <GraduationCap className="text-primary" size={20} />,
        },
    ];

    return (
        <section id="about" className="py-24 bg-slate-950/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Bio */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="space-y-8 lg:sticky lg:top-32"
                    >
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                                Crafting Digital <br />
                                <span className="text-primary">Masterpieces</span> with Logic.
                            </h2>
                            <div className="w-20 h-1 bg-primary rounded-full" />
                        </div>
                        <div className="glass p-8 rounded-3xl space-y-6 bg-white/5 border-white/5 shadow-2xl">
                            <p className="text-slate-400 text-lg leading-relaxed">
                                I am a developer who thrives at the intersection of logic and aesthetics. My journey has been a deliberate progression from crafting pixel-perfect frontend interfaces to architecting scalable, AI-integrated full-stack solutions.
                            </p>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                I specialize in turning complex problems into seamless digital realities, ensuring that every line of code serves both the user and the business goals.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Timeline */}
                    <div className="space-y-12">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                            <Briefcase className="text-primary" /> Professional Journey
                        </h3>
                        <div className="relative border-l-2 border-white/5 ml-4 space-y-12">
                            {timeline.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="relative pl-10"
                                >
                                    <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-slate-950 border-2 border-primary" />
                                    <div className="glass p-6 rounded-2xl space-y-2 hover:border-primary/30 transition-all group">
                                        <div className="flex justify-between items-start">
                                            <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.period}</span>
                                            {item.icon}
                                        </div>
                                        <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{item.role}</h4>
                                        <p className="text-sm font-medium text-secondary">{item.company}</p>
                                        <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
