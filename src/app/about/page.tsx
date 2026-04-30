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
            <Navbar />

            <main className="pt-24 pb-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto space-y-24">

                    {/* Hero Section */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative group"
                        >
                            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>


                            <div className="relative aspect-square md:aspect-[4/4.5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl mt-5">
                                <Image
                                    src="https://i.ibb.co.com/d08ZGS1N/Whats-App-Image-2026-04-30-at-1-27-48-AM.jpg"
                                    alt="Tanvirul Islam"
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    priority
                                    sizes="(max-width: 768px) 100vw, 60vw"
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

                    {/* Detailed Sections */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-bold flex items-center gap-3">
                                <span className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><FaCode /></span>
                                My Programming Journey
                            </h2>
                            <div className="text-slate-400 leading-relaxed space-y-4">
                                <p>
                                    It all started with a simple "Hello World" and a curiosity about how the internet actually works. What began as a hobby quickly turned into an obsession. I spent countless nights diving deep into documentation, experimenting with different frameworks, and breaking things just so I could learn how to fix them.
                                </p>
                                <p>
                                    The real turning point was when I built my first full-stack application. Seeing a database, a server, and a frontend communicate seamlessly for the first time was like watching magic happen. Since then, I&apos;ve been on a mission to master the art of full-stack development, constantly pushing myself to learn the latest technologies and best practices in the industry.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-bold flex items-center gap-3">
                                <span className="p-2 bg-pink-500/10 rounded-lg text-pink-400"><FaGraduationCap /></span>
                                The Work I Enjoy
                            </h2>
                            <div className="text-slate-400 leading-relaxed space-y-4">
                                <p>
                                    I thrive in environments where I can build <span className="text-white font-medium italic">scalable systems</span> from the ground up. I love the challenge of architecting a robust backend and the satisfaction of translating that into a pixel-perfect, highly responsive user interface.
                                </p>
                                <p>
                                    Whether it&apos;s optimizing complex database queries, implementing secure authentication flows, or creating smooth animations that enhance user experience—I find joy in the details. I enjoy working on projects that require both logical rigor and creative flair.
                                </p>
                            </div>
                        </motion.div>
                    </section>

                    {/* Hobbies & Personality */}
                    <section className="bg-[#0d121f] p-10 rounded-3xl border border-white/10 shadow-2xl space-y-8">
                        <div className="text-center space-y-2">
                            <h2 className="text-3xl font-bold">Beyond the Code</h2>
                            <p className="text-slate-400">What keeps me energized and inspired.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center space-y-4">
                                <div className="text-amber-400 text-4xl flex justify-center"><FaHeart /></div>
                                <h3 className="text-xl font-bold">Sports & Strategy</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    When I&apos;m not at my desk, you&apos;ll likely find me on the football pitch. I love the strategy, the teamwork, and the physical challenge. It teaches me discipline and how to stay calm under pressure—skills that translate directly to my coding.
                                </p>
                            </div>
                            <div className="text-center space-y-4">
                                <div className="text-green-400 text-4xl flex justify-center">🌿</div>
                                <h3 className="text-xl font-bold">Nature Enthusiast</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    There&apos;s something about a quiet walk in nature that recharges my creativity. It gives me the perspective I need to solve complex problems. I find inspiration in the patterns of the natural world.
                                </p>
                            </div>
                            <div className="text-center space-y-4">
                                <div className="text-blue-400 text-4xl flex justify-center">🎨</div>
                                <h3 className="text-xl font-bold">Continuous Learning</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    I&apos;m a lifelong learner. Whether it&apos;s exploring a new programming paradigm, reading about history, or trying out a new recipe, I&apos;m always looking for ways to expand my horizons and grow as a person.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Personality Quote */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="py-16 text-center border-t border-white/5"
                    >
                        <blockquote className="max-w-3xl mx-auto space-y-6">
                            <p className="text-2xl md:text-3xl italic text-slate-300 leading-relaxed">
                                &quot;I believe coding is more than just giving instructions to a computer—it&apos;s about solving human problems with elegance and efficiency.&quot;
                            </p>
                            <footer className="text-blue-400 font-bold tracking-widest uppercase text-sm">— Tanvirul Islam</footer>
                        </blockquote>
                    </motion.section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;