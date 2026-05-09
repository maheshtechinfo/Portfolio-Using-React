import { motion } from "framer-motion";

function About() {

    return (
        <motion.section
            className="container py-5"

            initial={{ opacity: 0, y: 100 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}
        >

            <h2 className="mb-4">

                <i className="bi bi-person-fill me-2"></i>

                About Me

            </h2>

            <p className="lead">

                Passionate Full Stack Developer skilled in Spring Boot,
                React, REST APIs, Hibernate, and MySQL.

            </p>

        </motion.section>
    );
}

export default About;