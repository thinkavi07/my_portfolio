"use client";

import React, { useEffect, useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Optimization: Particle count based on device
const PARTICLE_COUNT = 3000;

function Particles() {
    const ref = useRef<THREE.Points>(null!);
    const { mouse, viewport } = useThree();

    const positions = useMemo(() => {
        const pos = new Float32Array(PARTICLE_COUNT * 3);
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, []);

    useFrame((state, delta) => {
        // Ambient slow rotation
        ref.current.rotation.y += delta * 0.05;

        // Smooth mouse parallax (lerping)
        const targetX = (mouse.x * viewport.width) / 100;
        const targetY = (mouse.y * viewport.height) / 100;

        ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetX, 0.05);
        ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, 0.05);
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#10b981"
                size={0.015}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.3}
            />
        </Points>
    );
}

const MouseGlow = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-1000"
            style={{
                background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.03), transparent 80%)`,
            }}
        />
    );
};

export default function GlobalScene() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsMobile(window.innerWidth < 768);
    }, []);

    if (isMobile) return null;

    return (
        <>
            <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#020617]">
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 75 }}
                    dpr={[1, 2]} // Clamping devicePixelRatio for performance
                    gl={{ antialias: false, powerPreference: "high-performance" }}
                >
                    <Particles />
                </Canvas>
            </div>
            <MouseGlow />
        </>
    );
}
