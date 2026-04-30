import Footer from "@/components/Shared/Footer/Footer";
import Navbar from "@/components/Shared/Navbar/Navbar";
import React from "react";
import AboutMe from "@/components/modules/AboutMe/AboutMe";

const AboutPage = () => {
    return (
        <div className="bg-slate-950 text-white selection:bg-blue-500/30">
            <Navbar />
            <AboutMe />
            <Footer />
        </div>
    );
};

export default AboutPage;