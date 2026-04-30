"use client"
import Footer from '@/components/Shared/Footer/Footer'
import Navbar from '@/components/Shared/Navbar/Navbar'
import React from 'react'
import { useParams } from 'next/navigation'
import { projects } from '@/data/projects'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const ProjectDetailsPage = () => {
    const params = useParams();
    const id = params?.id;
    const project = projects.find(p => p.id === Number(id));

    if (!project) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                <h1 className="text-2xl font-bold">Project not found</h1>
            </div>
        );
    }

    return (
        <div className="bg-slate-950 text-white selection:bg-blue-500/30">
            <Navbar />

            <main className="min-h-screen pt-24 pb-20 px-6 md:px-12">
                <div className="max-w-5xl mx-auto space-y-12">

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">
                            {project.title}
                        </h1>
                        <div className="flex flex-wrap justify-center gap-2">
                            {project.tags.map((tag, index) => (
                                <span key={index} className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Main Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                    </motion.div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* Sidebar / Links */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="space-y-6"
                        >
                            <div className="bg-[#0d121f] p-6 rounded-2xl border border-white/5 space-y-4">
                                <h3 className="text-xl font-bold">Project Links</h3>
                                <div className="flex flex-col gap-3">
                                    <a href={project.github} target="_blank" className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10">
                                        <span className="flex items-center gap-2 font-medium"><FaGithub /> GitHub</span>
                                        <span className="text-xs opacity-50">View Source</span>
                                    </a>
                                    <a href={project.link} target="_blank" className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-600 to-pink-600 rounded-xl transition-all shadow-lg shadow-blue-500/20">
                                        <span className="flex items-center gap-2 font-bold"><FaExternalLinkAlt /> Live Demo</span>
                                        <span className="text-xs opacity-80">Visit Site</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="md:col-span-2 space-y-10"
                        >
                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold text-blue-400">Brief Description</h2>
                                <p className="text-slate-300 leading-relaxed text-lg">
                                    {project.briefDescription}
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold text-pink-400">Challenges Faced</h2>
                                <p className="text-slate-300 leading-relaxed text-lg">
                                    {project.challenges}
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold text-amber-400">Future Plans</h2>
                                <p className="text-slate-300 leading-relaxed text-lg">
                                    {project.futurePlans}
                                </p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    )
}

export default ProjectDetailsPage