function ProjectCard({ project }) {
    return (
        <div className="card bg-dark text-white p-4 h-100 shadow-lg border-secondary">

            <h3 className="mb-3">{project.title}</h3>

            <p>{project.desc}</p>

            <span className="badge bg-info text-dark p-2 mt-2">
                {project.tech}
            </span>

        </div>
    );
}

export default ProjectCard;