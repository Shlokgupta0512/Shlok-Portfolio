import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CinematicBackground = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none -z-50 overflow-hidden bg-slate-950">
            {/* Animated Gradient Orb 1 (Top Left - Violet) */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] bg-violet-900/20 rounded-full blur-[120px]"
            />

            {/* Animated Gradient Orb 2 (Bottom Right - Cyan) */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -30, 0],
                    y: [0, -50, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] bg-cyan-900/20 rounded-full blur-[120px]"
            />

            {/* Animated Gradient Orb 3 (Center - Indigo) */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-indigo-900/10 rounded-full blur-[150px]"
            />

            {/* Particle Field - Increased Density & Visibility */}
            <div className="absolute inset-0 z-0">
                {[...Array(60)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        initial={{
                            x: Math.random() * 100 + "vw",
                            y: Math.random() * 100 + "vh",
                            scale: Math.random() * 0.5 + 0.5,
                            opacity: Math.random() * 0.8 + 0.2, // Increased opacity
                        }}
                        animate={{
                            y: [null, Math.random() * -30 + "vh"], // More movement
                            opacity: [0.2, 0.8, 0.2] // Pulsing effect
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10, // Faster
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 5
                        }}
                        style={{
                            width: Math.random() * 2 + 1 + "px",
                            height: Math.random() * 2 + 1 + "px",
                            boxShadow: "0 0 10px rgba(255, 255, 255, 0.3)" // Glow
                        }}
                    />
                ))}
            </div>

            {/* Shooting Stars - New Effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={`star-${i}`}
                        className="absolute h-[2px] w-[100px] bg-gradient-to-r from-transparent via-white to-transparent"
                        initial={{
                            x: -100,
                            y: Math.random() * 50 + "vh",
                            opacity: 0
                        }}
                        animate={{
                            x: window.innerWidth + 100,
                            y: Math.random() * 50 + 50 + "vh",
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: Math.random() * 10 + i * 5,
                            ease: "linear"
                        }}
                        style={{
                            rotate: 45,
                            boxShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
                        }}
                    />
                ))}
            </div>

            {/* Interactive Grid Overlay */}
            <motion.div
                className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)] opacity-30"
                style={{
                    x: mousePosition.x * -20,
                    y: mousePosition.y * -20
                }}
            />

            {/* Subtle Scanlines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none" />
        </div>
    );
};

export default CinematicBackground;
