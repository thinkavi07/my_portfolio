"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Zap, PenTool, CheckCircle2 } from "lucide-react";

const Services = () => {
    const services = [
        {
            title: "Premium Frontend Design",
            icon: <Layout className="text-primary" size={32} />,
            benefits: ["High conversion rates", "Visual storytelling", "Optimized performance"],
            description: "Crafting interfaces that aren't just beautiful, but are engineered to guide users towards action."
        },
        {
            title: "AI & n8n Automation",
            icon: <Zap className="text-primary" size={32} />,
            benefits: ["Reduced operational costs", "Error-free workflows", "Scalable business logic"],
            description: "Implementing intelligent automation that saves hours of manual labor and streamlines your operations."
        },
        {
            title: "Strategic Visual Design",
            icon: <PenTool className="text-primary" size={32} />,
            benefits: ["Brand authority", "Consistent identity", "Premium aesthetics"],
            description: "Designing visual assets in Figma and Photoshop that elevate your brand's professional presence."
        }
    ];

    return (
        <section id="services" className="py-24 bg-slate-900/20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Core <span className="text-primary">Deliverables</span></h2>
                    <p className="text-secondary max-w-xl mx-auto italic font-medium">
                        Benefit-driven solutions for the modern digital era.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2rem] border-white/5 bg-slate-900/40 space-y-8 flex flex-col hover:border-primary/20 transition-all group"
                        >
                            <div className="p-4 bg-primary/10 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>
                            <div className="space-y-4 flex-grow">
                                <h3 className="text-2xl font-bold">{service.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                            </div>
                            <ul className="space-y-3 pt-6 border-t border-white/5">
                                {service.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-300">
                                        <CheckCircle2 size={16} className="text-primary" /> {benefit}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
