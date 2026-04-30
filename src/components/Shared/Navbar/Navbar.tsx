"use client"
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.png"
import Image from "next/image";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { title: "Home", href: "/" },
        { title: "Projects", href: "/projects" },
        { title: "Skills", href: "/skills" },
        { title: "About", href: "/about" },
        { title: "Contact", href: "/contact" },
    ];

    // Mobile Menu Open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-2 bg-slate-950/60 backdrop-blur-xl border-b border-white/5 shadow-2xl">
                <div className="flex items-center">
                    <Image
                        src={logo}
                        alt="Logo"
                        width={120}
                        height={30}
                        className="w-28 md:w-36 h-auto"
                    />
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.title}
                                className={`relative transition-colors duration-300 ${isActive ? "text-white" : "text-slate-400 hover:text-white"}`}
                                href={item.href}
                            >
                                {item.title}
                                {isActive && (
                                    <motion.div
                                        layoutId="desktopUnderline"
                                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 to-pink-500"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/contact" className="hidden md:block">
                        <button className="relative group px-6 py-2 rounded-full overflow-hidden transition-all active:scale-95">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-pink-600"></div>
                            <div className="relative px-5 py-1.5 bg-slate-950 rounded-full group-hover:bg-transparent transition-all duration-300">
                                <span className="text-sm font-semibold text-white">Hire Me</span>
                            </div>
                        </button>
                    </Link>

                    <button onClick={() => setIsOpen(true)} className="md:hidden text-white p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Side Menu */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 bottom-0 h-full w-[75%] max-w-[300px] bg-slate-950 border-l border-white/10 z-[70] md:hidden shadow-2xl flex flex-col"
                        >
                            {/* Scrollable Container */}
                            <div className="flex-1 overflow-y-auto px-8 pt-6 pb-12" style={{ touchAction: 'pan-y' }}>
                                {/* Close Button */}
                                <div className="flex justify-end mb-8">
                                    <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                        </svg>
                                    </button>
                                </div>

                                {/* Menu Links */}
                                <div className="flex flex-col gap-4">
                                    {menuItems.map((item) => {
                                        const isActive = pathname === item.href;
                                        return (
                                            <Link
                                                key={item.title}
                                                onClick={() => setIsOpen(false)}
                                                className={`text-2xl font-semibold flex items-center justify-between transition-colors ${isActive ? "text-blue-400" : "text-slate-300 hover:text-white"}`}
                                                href={item.href}
                                            >
                                                {item.title}
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="mobileActive"
                                                        className="w-2.5 h-2.5 bg-pink-500 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]"
                                                    />
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>

                                {/* Mobile Hire Me Button */}
                                <div className="mt-3">
                                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                                        <button className="w-full bg-gradient-to-r from-blue-600 to-pink-600 text-white font-bold py-4 rounded-xl active:scale-95 transition-transform shadow-lg shadow-blue-500/20">
                                            Hire Me
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;