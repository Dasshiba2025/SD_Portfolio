function ProjectCard({ project }) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Image */}
            <div className="overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            {/* Content */}
            <div className="p-6">

                <h3 className="text-xl font-bold text-white">
                    {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                {/* Buttons */}
                {(project?.github?.trim() || project?.demo?.trim()) && (
                    <div className="mt-6 flex gap-3">
                        {project?.github?.trim() && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                            >
                                GitHub
                            </a>
                        )}

                        {project?.demo?.trim() && (
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                                Live Demo
                            </a>
                        )}
                    </div>
                )}

            </div>
        </article>
    );
}
export default ProjectCard;