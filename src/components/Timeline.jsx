import { motion } from "framer-motion";

function Timeline() {

    return (

        <motion.section
            className="container py-5"

            initial={{ opacity: 0, x: 100 }}

            whileInView={{ opacity: 1, x: 0 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}
        >

            <h2 className="mb-5 text-center">

                <i className="bi bi-clock-history me-2"></i>

                Experience

            </h2>

            <motion.div
                className="card p-4 shadow-lg"

                whileHover={{ scale: 1.03 }}
            >

                <h4>2026</h4>

                <p>
                    Built React + Spring Boot Full Stack Applications
                </p>

            </motion.div>

        </motion.section>

    );
}

export default Timeline;