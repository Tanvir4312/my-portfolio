import Footer from "@/components/Shared/Footer/Footer";
import Navbar from "@/components/Shared/Navbar/Navbar";
import React from "react";
import {
    SiTailwindcss, SiJavascript, SiReact, SiNodedotjs,
    SiMongodb, SiNextdotjs, SiPostgresql,
    SiTypescript, SiDocker
} from "react-icons/si";

const Skills = () => {

    const skillsData = [
        {
            icon: <SiNextdotjs />,
            name: "Next.js",
            description: "Building SEO-friendly, blazing fast full-stack applications with Server Components.",
            color: "text-white"
        },
        {
            icon: <SiReact />,
            name: "React",
            description: "Crafting interactive user interfaces and complex state management with ease.",
            color: "text-blue-400"
        },
        {
            icon: <SiTypescript />,
            name: "TypeScript",
            description: "Enhancing code reliability and maintainability with static typing and modern JS features.",
            color: "text-blue-500"
        },
        {
            icon: <SiNodedotjs />,
            name: "Node.js",
            description: "Developing scalable backend systems and high-performance server-side logic.",
            color: "text-green-500"
        },
        {
            icon: <SiPostgresql />,
            name: "PostgreSQL",
            description: "Architecting complex relational databases with focus on performance and data integrity.",
            color: "text-sky-500"
        },
        {
            icon: <SiMongodb />,
            name: "MongoDB",
            description: "Handling non-relational data with flexible schemas for high-speed performance.",
            color: "text-emerald-400"
        },
        {
            icon: <SiDocker />,
            name: "Docker",
            description: "Containerizing applications to ensure consistency across different development environments.",
            color: "text-blue-400"
        },
        {
            icon: <SiTailwindcss />,
            name: "Tailwind CSS",
            description: "Designing modern, utility-first layouts that are fully responsive and lightweight.",
            color: "text-sky-400"
        },
        {
            icon: <SiJavascript />,
            name: "JavaScript",
            description: "Utilizing ES6+ features to build dynamic and interactive web functionalities.",
            color: "text-yellow-400"
        }
    ];

    return (
        <>
            <Navbar />

            <section className="bg-[#0b0f1a] text-white py-16 md:py-24 px-6 md:px-12 overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    {/* Header Section */}
                    <div className="text-center mb-16 md:mb-20 space-y-3">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                            Skills & <span className="bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">Technologies</span>
                        </h2>
                        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                            I specialize in the FULL stack and modern DevOps tools to build high-performance, industry-standard web applications.
                        </p>
                    </div>

                    {/* Skills Grid - Responsive Layout */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {skillsData.map((skill, index) => (
                            <div
                                key={index}
                                className="relative group p-px rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                            >
                                {/* Animated Gradient Border Line */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-slate-800 to-pink-600/20 group-hover:from-blue-600 group-hover:to-pink-600 transition-all duration-500"></div>

                                {/* Inner Card Content */}
                                <div className="relative bg-[#0d121f] p-8 md:p-10 rounded-2xl h-full flex flex-col items-center text-center space-y-5">
                                    {/* Icon with Glow */}
                                    <div className={`relative ${skill.color} transition-transform duration-500 group-hover:scale-110`}>
                                        <div className="absolute -inset-4 bg-white/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <span className="relative text-5xl md:text-6xl">{skill.icon}</span>
                                    </div>

                                    {/* Text Content */}
                                    <div className="space-y-2">
                                        <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{skill.name}</h3>
                                        <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
                                            {skill.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
            <Footer />
        </>
    );
};

export default Skills;