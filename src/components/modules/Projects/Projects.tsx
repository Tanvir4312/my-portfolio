"use client"
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";

const Projects = () => {
    return (
        <section className="bg-slate-950 text-white py-28 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">Projects</span>
                    </h2>
                    <p className="text-slate-400 text-lg">Here are some of the real-world projects I've built using the MERN stack.</p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            // for making card height equal flex-col and h-full
                            className="group relative flex flex-col h-full min-h-[580px] bg-[#0d121f] rounded-3xl border border-white/10 overflow-hidden hover:border-blue-500/50 transition-all duration-500 shadow-2xl"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 w-full overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d121f] to-transparent opacity-60"></div>
                            </div>

                            {/* Content Container */}
                            <div className="p-8 flex flex-col flex-grow space-y-4">
                                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-slate-400 text-sm md:text-base leading-relaxed flex-grow">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 pb-4">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons Container - three buttons in a row */}
                                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                                    {/* GitHub Button */}
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-medium transition-all border border-white/10">
                                        GitHub ↗
                                    </a>

                                    {/* View Details Button - added dynamically from project details page */}
                                    <Link href={`/projects/details/${project.id}`} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-xs font-semibold text-white transition-all shadow-md">
                                        Details →
                                    </Link>

                                    {/* Live Demo Button */}
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-blue-600 to-pink-600 rounded-xl text-xs font-medium transition-all shadow-lg shadow-blue-500/20">
                                        Live ↗
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;