"use client";
import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950">
            <div className="relative flex flex-col items-center gap-8">
                {/* Main Logo / Brand Pulse */}
                <div className="relative">
                    {/* Outer Glows */}
                    <div className="absolute -inset-4 bg-blue-600/20 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute -inset-8 bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>

                    {/* Central Loading Element */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                        }}
                        className="relative w-24 h-24 flex items-center justify-center rounded-3xl bg-gradient-to-tr from-blue-600 to-pink-600 shadow-2xl shadow-blue-500/20"
                    >
                        <span className="text-white text-3xl font-black italic tracking-tighter">
                            T
                        </span>
                    </motion.div>
                </div>

                {/* Loading Text */}
                <div className="flex flex-col items-center gap-2">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent"
                    >
                        Tanvirul Islam
                    </motion.h2>

                    <div className="flex gap-1.5 items-center">
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                            className="w-1.5 h-1.5 rounded-full bg-blue-400"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                            className="w-1.5 h-1.5 rounded-full bg-slate-600"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                            className="w-1.5 h-1.5 rounded-full bg-pink-400"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loading;
