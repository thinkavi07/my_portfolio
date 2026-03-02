"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Target, TrendingUp, ShieldCheck } from "lucide-react";

const Achievements = () => {
    const achievements = [
        {
            title: "AI Automation Expert",
            desc: "Implemented 10+ complex n8n workflows for enterprise data processing.",
            icon: <Target className="text-primary" />,
        },
        {
            title: "Full-Stack Optimization",
            desc: "Scalability lead: Handled 2x traffic on Java/SQL backend with zero lag.",
            icon: <TrendingUp className="text-primary" />,
        },
        {
            title: "Top Contributor",
            desc: "Recognized for UI excellence during Elevate Labs internship.",
            icon: <Award className="text-primary" />,
        },
        {
            title: "AWS Deployment lead",
            desc: "Orchestrated multiple production environments on AWS cloud.",
            icon: <ShieldCheck className="text-primary" />,
        },
    ];

    return (
        <section className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="glass p-12 rounded-[3rem] relative overflow-hidden">
                    {/* Animated Glow Background */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-12">
                        <div className="lg:col-span-1 space-y-4">
                            <h2 className="text-3xl font-extrabold tracking-tighter">Milestones & <br /><span className="text-primary">Impact</span></h2>
                            <p className="text-sm text-secondary font-medium italic">Measuring success through technical growth and tangible results.</p>
                        </div>

                        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {achievements.map((ach, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex gap-6"
                                >
                                    <div className="p-3 glass h-fit rounded-xl bg-primary/5">
                                        {ach.icon}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-white text-lg">{ach.title}</h4>
                                        <p className="text-xs text-slate-400 leading-relaxed font-medium">{ach.desc}</p>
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

export default Achievements;
