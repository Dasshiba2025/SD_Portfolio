import projects from "../../data/projects";
import ProjectCard from "../ProjectCard";

function Projects() {
    return (
        <section id="projects" className="relative py-12">
            <div className="mx-auto max-w-7xl min-h-screen px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="font-semibold text-4xl text-blue-500">
                        My Projects
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white md:text-3xl">
                        Things I've Built
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-400">
                        A collection of projects I've worked on using different
                        technologies and frameworks.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Projects;