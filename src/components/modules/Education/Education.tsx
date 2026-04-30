"use client"
import React from "react";
import { motion } from "framer-motion";

const Education = () => {
    const educationData = [
        {
            institution: "University of Dhaka",
            degree: "Graduation in Arabic Department",
            duration: "2021 - 2025",
            description: "Completed graduation from the prestigious Arabic Department, focusing on linguistics, literature, and cultural history.",
            icon: "🎓"
        },
        {
            institution: "Tamirul Millat Kamil Madrasah",
            degree: "Alim (HSC Equivalent)",
            duration: "2018 - 2020",
            description: "Achieved Alim certificate with a strong foundation in Islamic studies and general subjects.",
            icon: "📜"
        },
        {
            institution: "Tamirul Millat Kamil Madrasah",
            degree: "Dakhil (SSC Equivalent)",
            duration: "2016 - 2017",
            description: "Completed secondary education with excellence, focusing on core academic subjects.",
            icon: "📖"
        }
    ];

    return (
        <section className="bg-slate-950 text-white py-20 md:py-32 px-6 md:px-12">
            <div className="max-w-5xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-20 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold tracking-tight"
                    >
                        Educational <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">Qualification</span>
                    </motion.h2>
                    <p className="text-slate-400 text-lg">My academic journey and milestones.</p>
                </div>

                {/* Timeline / Card Container */}
                <div className="space-y-12">
                    {educationData.map((edu, index) => (
                        <motion.div
                            key={index}
                            // In-view animation
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1
                            }}
                            // Viewport er baire gele abar initial state e fire jabe (Vanish hobe)
                            exit={{ opacity: 0, y: -50, scale: 0.9 }}
                            transition={{
                                duration: 0.6,
                                ease: "easeOut",
                                delay: 0.1
                            }}
                            // 'once: false' নিশ্চিত করে যে এটি বারবার এনিমেট হবে
                            viewport={{ once: false, amount: 0.3 }}
                            className="relative group p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-500 shadow-2xl overflow-hidden"
                        >
                            {/* Animated Background Gradient */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>

                            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-slate-900 border border-white/10 text-4xl shadow-inner group-hover:scale-110 transition-transform duration-500">
                                        {edu.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                            {edu.institution}
                                        </h3>
                                        <p className="text-pink-400 font-semibold text-lg">{edu.degree}</p>
                                    </div>
                                </div>
                                <div className="md:text-right">
                                    <span className="inline-block px-5 py-2 rounded-xl bg-blue-500/10 text-blue-400 text-sm font-bold border border-blue-500/20 tracking-wider">
                                        {edu.duration}
                                    </span>
                                </div>
                            </div>

                            <div className="relative mt-6 md:ml-20 text-slate-400 text-lg leading-relaxed max-w-3xl">
                                {edu.description}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Education;