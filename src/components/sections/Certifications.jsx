import { certifications } from "../../data/certifications";

export default function Certifications() {
    return (
        <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="relative py-12"
        >
            <div className="mx-auto max-w-7xl min-h-screen px-6">
                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="font-semibold text-4xl text-blue-500">
                        My Certifications
                    </p>
                    <h2
                        id="certifications-heading"
                        className="mt-2 text-3xl font-bold text-white md:text-3xl"
                    >
                        Credentials & Achievements
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-gray-400">
                        A collection of verified certifications and courses I've completed to validate my technical skills.
                    </p>
                </div>

                {/* Certification Cards */}
                <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
                    {certifications.map((cert) => (
                        <article
                            key={cert.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-gray-800 bg-gray-900/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
                        >
                            <div>
                                {/* Certificate Image / Badge */}
                                {cert.image && (
                                    <div className="h-48 w-full overflow-hidden border-b border-gray-800 bg-gray-950">
                                        <img
                                            src={cert.image}
                                            alt={`${cert.title} certificate`}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                {/* Card Content */}
                                <div className="p-6 pb-0">
                                    <span className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                                        {cert.issueDate}
                                    </span>
                                    <h3 className="text-xl font-bold text-white">
                                        {cert.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-400">
                                        {cert.issuer}
                                    </p>
                                </div>
                            </div>

                            {/* Card Footer / Link */}
                            {cert.credentialUrl && (
                                <div className="p-6 pt-0">
                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-flex items-center text-sm font-medium text-blue-500 transition-colors hover:text-blue-400"
                                    >
                                        Verify Credential →
                                    </a>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
