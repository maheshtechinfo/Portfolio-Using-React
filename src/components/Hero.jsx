import { motion } from "framer-motion";

import { TypeAnimation } from "react-type-animation";

function Hero() {

    return (
        <section className="container text-center py-5">

            <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="display-2 fw-bold"
            >
                Hi, I'm Mahesh Kumar
            </motion.h1>

            <div className="mt-4">

                <TypeAnimation
                    sequence={[
                        "Java Full Stack Developer",
                        2000,

                        "Spring Boot Developer",
                        2000,

                        "React Developer",
                        2000,

                        "Backend Engineer",
                        2000
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="fs-2 text-info fw-semibold"
                />

            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="lead mt-4"
            >
                Building scalable web applications with modern technologies.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
            >

                <div className="mt-4">

                    <a href="/projects" className="btn btn-info btn-lg">

                        <i className="bi bi-rocket-takeoff-fill me-2"></i>

                        Explore Projects

                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="btn btn-outline-info btn-lg ms-3"
                    >

                        <i className="bi bi-download me-2"></i>

                        Download Resume

                    </a>

                </div>

            </motion.div>

            {/* SOCIAL ICONS */}

            <div className="social-icons d-flex justify-content-center gap-4 mt-5">

                <a
                    href="https://github.com/YOUR_USERNAME"
                    target="_blank"
                    rel="noreferrer"
                    className="fs-2 text-light"
                >
                    <i className="bi bi-github"></i>
                </a>

                <a
                    href="https://instagram.com/YOUR_USERNAME"
                    target="_blank"
                    rel="noreferrer"
                    className="fs-2 text-danger"
                >
                    <i className="bi bi-instagram"></i>
                </a>

                <a
                    href="https://facebook.com/YOUR_USERNAME"
                    target="_blank"
                    rel="noreferrer"
                    className="fs-2 text-primary"
                >
                    <i className="bi bi-facebook"></i>
                </a>

                <a
                    href="https://twitter.com/YOUR_USERNAME"
                    target="_blank"
                    rel="noreferrer"
                    className="fs-2 text-info"
                >
                    <i className="bi bi-twitter-x"></i>
                </a>

            </div>

        </section>
    );
}

export default Hero;