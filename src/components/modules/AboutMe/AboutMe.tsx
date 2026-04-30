"use client";
import Footer from "@/components/Shared/Footer/Footer";
import Navbar from "@/components/Shared/Navbar/Navbar";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGraduationCap, FaCode, FaHeart } from "react-icons/fa";

const AboutPage = () => {
    return (
        <div className="bg-slate-950 text-white selection:bg-blue-500/30">


            <main className="pt-24 pb-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto space-y-24">

                    {/* Hero Section */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative group h-full"
                        >
                            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                                <Image
                                    src="https://i.ibb.co.com/d08ZGS1N/Whats-App-Image-2026-04-30-at-1-27-48-AM.jpg"
                                    alt="Tanvirul Islam"
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    priority
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-6"
                        >
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                                About <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">Me</span>
                            </h1>
                            <p className="text-xl text-blue-400 font-medium">Full Stack Developer & Tech Enthusiast</p>
                            <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
                                <p>
                                    Hello! I&apos;m <span className="text-white font-semibold underline decoration-blue-500 decoration-2 underline-offset-4">Tanvirul Islam</span>, a dedicated Full Stack Developer with a relentless drive to build software that doesn&apos;t just work, but leaves a lasting impact. My journey into the world of technology wasn&apos;t just about learning code; it was about discovering a language that allows me to turn abstract ideas into tangible solutions.
                                </p>
                                <p>
                                    I specialize in crafting high-performance, scalable web applications using the modern tech stack—predominantly <span className="text-blue-400 font-medium">React, Next.js, Node.js, and PostgreSQL</span>. To me, every project is a puzzle waiting to be solved with elegance, efficiency, and a touch of creativity.
                                </p>
                            </div>
                        </motion.div>
                    </section>


                </div>
            </main>


        </div>
    );
};

export default AboutPage;