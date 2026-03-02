"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Database, Cloud, Zap, Cpu, Layout } from "lucide-react";
import Background3D from "./Background3D";

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse tracking for 3D effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set(e.clientX - centerX);
        mouseY.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const badges = [
        { icon: <Code2 size={20} />, label: "JS", color: "text-yellow-400" },
        { icon: <Cpu size={20} />, label: "Next.js", color: "text-white" },
        { icon: <Database size={20} />, label: "SQL", color: "text-blue-400" },
        { icon: <Cloud size={20} />, label: "AWS", color: "text-orange-400" },
        { icon: <Zap size={20} />, label: "n8n", color: "text-red-400" },
        { icon: <Layout size={20} />, label: "UI/UX", color: "text-emerald-400" },
    ];

    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section
            id="home"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="min-h-screen pt-20 flex flex-col items-center justify-center relative overflow-hidden bg-transparent perspective-1000"
        >
            {/* 3D Background Elements (Glows) */}
            <motion.div
                style={{ x: useTransform(mouseX, [-300, 300], [20, -20]), y: useTransform(mouseY, [-300, 300], [20, -20]) }}
                className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"
            />
            <motion.div
                style={{ x: useTransform(mouseX, [-300, 300], [-30, 30]), y: useTransform(mouseY, [-300, 300], [-30, 30]) }}
                className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"
            />

            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-12 lg:py-0">
                {/* Left Side: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-6 z-10 text-center lg:text-left"
                >
                    <div className="inline-block px-4 py-1 rounded-full glass border-primary/20 text-primary text-sm font-bold uppercase tracking-widest">
                        Welcome to my universe
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tighter">
                        Hello, I Am <br className="lg:hidden" /><span className="text-gradient">Kaviyarasan K</span>
                    </h1>
                    <h2 className="text-xl md:text-2xl text-secondary font-medium mt-2 italic">
                        AI Full Stack Developer
                    </h2>
                    <p className="text-base md:text-lg text-slate-400 max-w-lg mx-auto lg:mx-0 leading-relaxed antialiased">
                        Engineering the next generation of AI-powered web experiences. I bridge the gap between sophisticated backend intelligence and premium, high-converting frontend designs.
                    </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-8 py-3 bg-primary text-background font-bold rounded-lg hover:bg-accent transition-all shadow-lg shadow-primary/20 text-sm md:text-base"
                        >
                            Let’s Work Together
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#projects"
                            className="px-8 py-3 glass text-foreground font-bold rounded-lg hover:border-primary/50 transition-all text-sm md:text-base"
                        >
                            View Projects
                        </motion.a>
                    </div>
                </motion.div>

                {/* Right Side: Visuals */}
                <motion.div
                    style={{ rotateX, rotateY }}
                    className="relative flex justify-center items-center lg:scale-110 h-[400px] md:h-[500px]"
                >
                    {/* Main Circle (Profile Image) */}
                    <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-56 h-56 md:w-80 md:h-80 lg:w-[24rem] lg:h-[24rem] rounded-full border-2 border-primary/30 p-4 md:p-5 relative profile-glow transition-all"
                    >
                        <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden relative border border-white/10 shadow-2xl shadow-primary/20">
                            <img
                                src="/images/profile.jpeg"
                                alt="Kaviyarasan K Profile"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
                        </div>

                        {/* Floating Badges */}
                        {badges.map((badge, idx) => {
                            const total = badges.length;
                            const angle = ((idx / total) * 2 * Math.PI) + Math.PI / 4;
                            const radius = isMobile ? 160 : 240; // Responsive radius
                            const x = Number((Math.cos(angle) * radius).toFixed(2));
                            const y = Number((Math.sin(angle) * radius).toFixed(2));

                            return (
                                <motion.div
                                    key={idx}
                                    style={{
                                        left: `calc(50% + ${x}px)`,
                                        top: `calc(50% + ${y}px)`,
                                        transform: 'translate(-50%, -50%)',
                                        z: 50
                                    }}
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        delay: idx * 0.5,
                                    }}
                                    whileHover={{ scale: 1.1, z: 100 }}
                                    className="absolute glass p-2 md:p-3 rounded-xl md:rounded-2xl flex items-center gap-2 shadow-xl border-white/5 badge-glow transition-all z-20 whitespace-nowrap"
                                >
                                    <span className={badge.color}>{badge.icon}</span>
                                    <span className="text-[9px] md:text-xs font-bold text-white block">{badge.label}</span>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
