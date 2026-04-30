import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
    return (
        // footer with social media icons and links and copyright information in the bottom 
        <footer className="relative bg-gradient-to-b from-[#0d121f] to-[#030712] pt-16 pb-8 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto">

                {/* Main Footer Content */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10">

                    {/* Brand / Logo Section */}
                    <div className="text-2xl md:text-3xl font-bold tracking-tight">
                        <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">FULL</span>
                        <span className="text-slate-200 ml-2">Stack Developer</span>
                    </div>

                    {/* Social Icons Section */}
                    <div className="flex items-center gap-4">
                        <a href="https://www.facebook.com/tanvirul.islam.129856" target="_blank" className="w-11 h-11 bg-[#161b29] hover:bg-blue-600 text-slate-300 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 border border-white/5 hover:border-blue-500 shadow-xl">
                            <FaFacebookF size={18} />
                        </a>
                        <a href="https://x.com/TanveerTf211" target="_blank" className="w-11 h-11 bg-[#161b29] hover:bg-blue-400 text-slate-300 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 border border-white/5 hover:border-blue-400 shadow-xl">
                            <FaTwitter size={18} />
                        </a>
                        <a href="https://github.com/Tanvir4312" target="_blank" className="w-11 h-11 bg-[#161b29] hover:bg-pink-600 text-slate-300 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 border border-white/5 hover:border-pink-500 shadow-xl">
                            <FaGithub size={18} />
                        </a>
                        <a href="https://www.linkedin.com/in/tanvirul-islam-929538244" target="_blank" className="w-11 h-11 bg-[#161b29] hover:bg-blue-700 text-slate-300 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 border border-white/5 hover:border-blue-600 shadow-xl">
                            <FaLinkedinIn size={18} />
                        </a>
                    </div>
                </div>

                {/* Bottom Copyright Section */}
                <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-slate-500 text-sm md:text-base font-medium tracking-wide">
                        Copyright © 2026 Tanvir | All Rights Reserved
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;