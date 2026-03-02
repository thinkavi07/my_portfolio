"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, HardDrive, Smartphone, Server, Globe, PenTool, Zap, Cloud } from "lucide-react";

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Architecture",
            icon: <Layout className="text-primary" size={24} />,
            skills: ["HTML5", "Modern CSS", "JavaScript (ES6+)", "Tailwind CSS", "React/Next.js"],
            description: "Focused on performance, responsiveness, and pixel-perfect execution."
        },
        {
            title: "Backend & Data",
            icon: <Server className="text-primary" size={24} />,
            skills: ["Java", "SQL", "REST APIs", "Node.js (Basic)"],
            description: "Building robust engines that handle complex data with integrity."
        },
        {
            title: "Ecosystem & Tools",
            icon: <Cloud className="text-primary" size={24} />,
            skills: ["AWS", "GitHub", "n8n (AI Automation)", "Figma", "Photoshop"],
            description: "Using industry-standard tools to deploy, automate, and design."
        }
    ];

    return (
        <section id="skills" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center space-y-4 mb-20">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">The <span className="text-primary">Toolkit</span></h2>
                    <p className="text-secondary max-w-2xl mx-auto">
                        A comprehensive stack designed to bridge the gap between AI intelligence and premium user experiences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-3xl space-y-6 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-all flex flex-col h-full bg-slate-900/40"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-primary/10 rounded-2xl">
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-bold">{cat.title}</h3>
                            </div>

                            <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                                {cat.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {cat.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
