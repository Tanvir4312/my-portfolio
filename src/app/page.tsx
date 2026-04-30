import React from "react";
import Navbar from "../components/Shared/Navbar/Navbar";
import Hero from "../components/modules/Hero/Hero";
import AboutMe from "../components/modules/AboutMe/AboutMe";
import Skills from "../components/modules/Skills/Skills";
import Education from "@/components/modules/Education/Education";
import Projects from "@/components/modules/Projects/Projects";
import Contact from "@/components/modules/ContactUs/ContactUs";
import Footer from "@/components/Shared/Footer/Footer";

export default function Home() {
  return (
    <div className="bg-slate-950 text-white font-sans selection:bg-blue-500/30 overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <Navbar />
      {/* Hero Section */}
      <Hero />
      {/* About Section */}
      <AboutMe />
      {/* Skills Section */}
      <Skills />
      {/* Education Section */}
      <Education />
      {/* Projects Section */}
      <Projects />
      {/* Contact Section */}
      <Contact />
      {/* Footer */}
      <Footer />
    </div>
  );
}

