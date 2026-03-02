"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, MessageSquare, Linkedin, Github, Instagram } from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const socials = [
        { Icon: Linkedin, href: "https://www.linkedin.com/in/kaviyarasan-k-49a21b299/" },
        { Icon: Github, href: "https://github.com/thinkavi07" },
        { Icon: Instagram, href: "https://www.instagram.com/_.thinkavi/" }
    ];

    const handleSendMessage = () => {
        const { name, email, message } = formData;
        const subject = encodeURIComponent(`Portfolio Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:kaviyarasan786k@gmail.com?subject=${subject}&body=${body}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">Let's build the <br /><span className="text-gradient">Future Together.</span></h2>
                            <p className="text-secondary max-w-md text-lg leading-relaxed antialiased">
                                Ready to transform your vision into an AI-powered reality? Whether you have a specific project or just a wild idea, I'm here to architectural it.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="p-3 glass rounded-full bg-primary/5">
                                    <Mail size={20} className="text-primary" />
                                </div>
                                <span className="font-medium">kaviyarasan786k@gmail.com</span>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            {socials.map(({ Icon, href }, i) => (
                                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-2xl hover:bg-primary/10 transition-colors group">
                                    <Icon size={24} className="text-secondary group-hover:text-primary transition-colors" />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 bg-slate-900/40 space-y-8"
                    >
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/50 border border-white/5 rounded-2xl p-4 focus:border-primary/50 outline-none transition-all text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/50 border border-white/5 rounded-2xl p-4 focus:border-primary/50 outline-none transition-all text-sm"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Message</label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-slate-950/50 border border-white/5 rounded-2xl p-4 focus:border-primary/50 outline-none transition-all text-sm resize-none"
                                ></textarea>
                            </div>
                            <button
                                onClick={handleSendMessage}
                                className="w-full py-4 bg-primary text-background font-black rounded-2xl hover:bg-accent transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                            >
                                Send Message <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
