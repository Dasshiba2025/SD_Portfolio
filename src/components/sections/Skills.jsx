import skills from "../../data/skills";

function Skills() {
    return (
        <section id="skills" className="relative py-12">
            <div className="mx-auto max-w-7xl min-h-screen px-6">
               
                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="font-semibold text-4xl text-blue-500">
                        My Skills
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white md:text-3xl">
                        Technologies I Work With
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-400">
                        Here are some of the technologies and tools I use to build
                        modern, responsive and user-friendly web applications.
                    </p>
                </div>

                {/* Skills */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

                    {skills.map((skill) => {
                        const Icon = skill.icon;

                        return (
                            <div
                                key={skill.name}
                                className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-xl"
                            >
                                <Icon className="text-4xl text-blue-500 transition-transform duration-300 group-hover:scale-110" />

                                <h3 className="mt-4 font-semibold text-white">
                                    {skill.name}
                                </h3>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}

export default Skills;