import { motion } from "framer-motion";

function Skills() {

    const skills = [
        "Java",
        "Java 8 Features",
        "Spring Boot",
        "React",
        "MySQL",
        "Hibernate",
        "Data JPA",
        "MVC",
        "REST API"

    ];

    return (

        <motion.section
            className="container py-5"

            initial={{ opacity: 0, x: -100 }}

            whileInView={{ opacity: 1, x: 0 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}
        >

            <h2 className="mb-5 text-center">

                <i className="bi bi-lightning-fill me-2"></i>

                Skills

            </h2>

            <div className="row g-4">

                {skills.map((skill, index) => (

                    <motion.div
                        className="col-md-4"

                        key={index}

                        whileHover={{ scale: 1.1 }}
                    >

                        <div className="card p-4 text-center shadow-lg">

                            <h4>{skill}</h4>

                        </div>

                    </motion.div>

                ))}

            </div>

        </motion.section>

    );
}

export default Skills;