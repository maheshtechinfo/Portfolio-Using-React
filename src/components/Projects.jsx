import { motion } from "framer-motion";

import projects from "../data/projects";

import ProjectCard from "./ProjectCard";

function Projects() {

    return (

        <motion.section
            className="container py-5"

            initial={{ opacity: 0, y: 100 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}
        >

            <h2 className="mb-5 text-center">

                <i className="bi bi-code-slash me-2"></i>

                Projects

            </h2>

            <div className="row g-4">

                {projects.map((project, index) => (

                    <motion.div
                        className="col-md-4"

                        key={index}

                        initial={{ opacity: 0, scale: 0.8 }}

                        whileInView={{ opacity: 1, scale: 1 }}

                        transition={{ delay: index * 0.2 }}

                        viewport={{ once: true }}
                    >

                        <ProjectCard project={project} />

                    </motion.div>

                ))}

            </div>

        </motion.section>

    );
}

export default Projects;