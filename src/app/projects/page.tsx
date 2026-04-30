import Footer from "@/components/Shared/Footer/Footer";
import Navbar from "@/components/Shared/Navbar/Navbar";
import React from "react";
import Projects from "@/components/modules/Projects/Projects";

const ProjectsPage = () => {
    return (
        <>
            <Navbar />
            <Projects />
            <Footer />
        </>
    );
};

export default ProjectsPage;