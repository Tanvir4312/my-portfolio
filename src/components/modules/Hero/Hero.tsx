"use client";
import React, { useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";
import gsap from "gsap";
import Typewriter from "typewriter-effect";
import { FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // GSAP Floating Animation for Tech Icons
        iconRefs.current.forEach((icon, index) => {
            if (icon) {
                gsap.to(icon, {
                    y: "random(-20, 20)",
                    x: "random(-10, 10)",
                    rotation: "random(-10, 10)",
                    duration: "random(2, 4)",
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: index * 0.2,
                });
            }
        });

        // Parallax effect on mouse move
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 40;
            const yPos = (clientY / window.innerHeight - 0.5) * 40;

            gsap.to(".parallax-element", {
                x: xPos,
                y: yPos,
                duration: 1,
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
            },
        },
    };

    return (
        <div className="md:pt-10" ref={containerRef}>
            {/* Hero Section */}
            <main className="relative min-h-screen flex items-center pt-20 md:pt-0 overflow-hidden">
                {/* Background Ambient Glows */}
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-pink-600/20 rounded-full blur-[150px] animate-pulse delay-700"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
                    {/* Social Links Side Bar (Desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="hidden xl:flex flex-col gap-6 absolute left-12 top-1/2 -translate-y-1/2"
                    >
                        {[
                            { icon: <FaLinkedin size={22} />, color: "hover:text-blue-400", link: "https://www.linkedin.com/in/tanvirul-islam-929538244" },
                            { icon: <FaGithub size={22} />, color: "hover:text-white", link: "https://github.com/Tanvir4312" },
                            { icon: <FaXTwitter size={22} />, color: "hover:text-blue-400", link: "https://x.com/TanveerTf211" },
                            { icon: <FaFacebook size={22} />, color: "hover:text-blue-600", link: "https://www.facebook.com/tanvirul.islam.129856" },
                        ].map((item, index) => (
                            <motion.a
                                key={index}
                                href={item.link}
                                target="_blank"

                                whileHover={{ scale: 1.2, x: 5 }}
                                className={`w-12 h-12 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-400 ${item.color} transition-all duration-300 shadow-2xl`}
                            >
                                {item.icon}
                            </motion.a>
                        ))}
                    </motion.div>
                    {/* Left Side: Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1"
                    >
                        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
                            <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">
                                Available for Hire
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight"
                        >
                            Tanvirul{" "}
                            <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">
                                Islam
                            </span>
                            <br />
                            <span className="text-amber-500 text-3xl md:text-5xl">
                                <Typewriter
                                    options={{
                                        strings: ['Frontend Developer', 'Web Developer', 'Full Stack Developer'],
                                        autoStart: true,
                                        loop: true,
                                    }}
                                />
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                        >
                            I build scalable full-stack applications using{" "}
                            <span className="text-blue-400">React, Next.js, Node.js, Express, TypeScript</span>{" "}
                            and <span className="text-pink-400">PostgreSQL and MongoDB</span>. I focus on
                            turning complex problems into elegant, fast-loading digital
                            solutions.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(59, 130, 246, 0.5)" }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-slate-950 font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-white/5"
                            >
                                <Link href="/projects">View Projects</Link>
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05, borderColor: "rgba(236, 72, 153, 0.5)" }}
                                whileTap={{ scale: 0.95 }}
                                className="group flex items-center gap-3 bg-slate-900 border border-white/10 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300"
                            >
                                Download Resume
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="group-hover:translate-y-1 transition-transform"
                                >
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" x2="12" y1="15" y2="3" />
                                </svg>
                            </motion.button>
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Profile & Orbitals */}
                    <div className="lg:col-span-5 relative flex justify-center items-center order-1 lg:order-2">
                        <div className="relative w-80 h-80 md:w-[500px] md:h-[500px] lg:w-[550px] lg:h-[550px] flex justify-center items-center">
                            {/* Orbit Circles */}
                            <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_20s_linear_infinite] opacity-30"></div>
                            <div className="absolute inset-8 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse] opacity-30"></div>

                            {/* Profile Image with Entrance & Parallax */}
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                                className="relative z-10"
                            >
                                <div className="parallax-element p-3 rounded-full bg-gradient-to-tr from-blue-500/20 to-pink-500/20 backdrop-blur-md border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                                    <div className="w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-slate-900">
                                        <Image
                                            width={500}
                                            height={500}
                                            priority
                                            className="w-full h-full object-cover scale-110"
                                            src="https://i.ibb.co.com/SD2tZfzh/Whats-App-Image-2026-04-30-at-12-47-36-AM.jpg"
                                            alt="Tanvirul Islam"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Tech Icons */}
                            <div className="absolute inset-0 pointer-events-none">
                                <TechIcon
                                    ref={(el) => { iconRefs.current[0] = el; }}
                                    icon="javascript"
                                    color="text-yellow-400"
                                    pos="top-[10%] right-[10%]"
                                />
                                <TechIcon
                                    ref={(el) => { iconRefs.current[1] = el; }}
                                    icon="deployed_code"
                                    color="text-blue-400"
                                    pos="top-[45%] -right-[5%]"
                                />
                                <TechIcon
                                    ref={(el) => { iconRefs.current[2] = el; }}
                                    icon="terminal"
                                    color="text-green-400"
                                    pos="bottom-[5%] right-[20%]"
                                />
                                <TechIcon
                                    ref={(el) => { iconRefs.current[3] = el; }}
                                    icon="database"
                                    color="text-emerald-500"
                                    pos="bottom-[15%] left-[0%]"
                                />
                                <TechIcon
                                    ref={(el) => { iconRefs.current[4] = el; }}
                                    icon="css"
                                    color="text-pink-400"
                                    pos="top-[20%] left-[5%]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// Reusable Tech Icon Component with forwardRef for GSAP
const TechIcon = React.forwardRef<
    HTMLDivElement,
    { icon: string; color: string; pos: string }
>(({ icon, color, pos }, ref) => {
    return (
        <div
            ref={ref}
            className={`absolute ${pos} hidden md:flex w-12 h-12 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-xl items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300 pointer-events-auto`}
        >
            <span className={`material-symbols-outlined ${color} text-[24px]`}>
                {icon}
            </span>
        </div>
    );
});

TechIcon.displayName = "TechIcon";

export default Hero;