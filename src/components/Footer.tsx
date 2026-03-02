"use client";

import React from "react";
import { Linkedin, Github, Instagram, Heart } from "lucide-react";

const Footer = () => {
    const socials = [
        { Icon: Linkedin, href: "https://www.linkedin.com/in/kaviyarasan-k-49a21b299/" },
        { Icon: Github, href: "https://github.com/thinkavi07" },
        { Icon: Instagram, href: "https://www.instagram.com/_.thinkavi/" }
    ];

    return (
        <footer className="py-12 border-t border-white/5 bg-slate-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-xl font-extrabold tracking-tighter">
                        KAVIYARASAN <span className="text-primary tracking-normal">K</span>
                    </div>

                    <div className="flex gap-6">
                        {socials.map(({ Icon, href }, i) => (
                            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-8 text-center text-[10px] text-slate-600 uppercase tracking-widest font-black">
                    © 2026 Kaviyarasan K. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
