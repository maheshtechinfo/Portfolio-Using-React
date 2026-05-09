import { motion } from "framer-motion";

function Contact() {

    return (

        <motion.section
            className="container py-5"

            initial={{ opacity: 0, y: 100 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}
        >

            <h2 className="text-center mb-5">

                <i className="bi bi-envelope-fill me-2"></i>

                Contact Me

            </h2>

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <motion.form
                        className="card bg-dark text-white p-4 border-secondary shadow-lg"

                        whileHover={{ scale: 1.02 }}
                    >

                        <input
                            type="text"
                            placeholder="Enter Name"
                            className="form-control mb-3"
                        />

                        <input
                            type="email"
                            placeholder="Enter Email"
                            className="form-control mb-3"
                        />

                        <textarea
                            rows="5"
                            placeholder="Enter Message"
                            className="form-control mb-3"
                        ></textarea>

                        <button className="btn btn-info">

                            <i className="bi bi-send-fill me-2"></i>

                            Send Message

                        </button>

                    </motion.form>

                </div>

            </div>

        </motion.section>

    );
}

export default Contact;