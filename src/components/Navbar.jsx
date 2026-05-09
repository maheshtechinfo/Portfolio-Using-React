import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 sticky-top">
            <div className="container-fluid">

                <Link className="navbar-brand text-info fw-bold fs-3" to="/">
                    MAHESH.
                </Link>

                <div className="d-flex gap-4">

                    <Link className="text-decoration-none text-light" to="/">
                        <i className="bi bi-house-fill me-2"></i>
                        Home
                    </Link>

                    <Link className="text-decoration-none text-light" to="/projects">
                        <i className="bi bi-code-slash me-2"></i>
                        Projects
                    </Link>

                    <Link className="text-decoration-none text-light" to="/contact">
                        <i className="bi bi-envelope-fill me-2"></i>
                        Contact
                    </Link>

                      <ThemeToggle />

                </div>
            </div>
        </nav>
    );
}

export default Navbar;