import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

function Contact() {
    return (
        <section id="contact" className="relative py-12">
            <div className="mx-auto max-w-7xl min-h-screen px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <p className="font-semibold text-4xl text-blue-500">
                        Contact Me
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white md:text-3xl">
                        Let's Work Together
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-400">
                        Have a project or opportunity in mind? Feel free to get in touch.
                        I'd love to hear from you.
                    </p>
                </div>

                {/* Contact Content */}
                <div className="grid gap-10 md:grid-cols-2">

                    {/* Contact Information */}
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm">

                        <h3 className="text-2xl font-bold text-white">
                            Get In Touch
                        </h3>

                        <p className="mt-4 leading-7 text-gray-400">
                            I'm always open to discussing new projects, development
                            opportunities, or interesting ideas.
                        </p>

                        {/* Contact Details */}
                        <div className="mt-8 space-y-6">

                            <div className="flex items-center gap-4">
                                <FaEnvelope className="text-xl text-blue-500" />

                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="text-white">
                                        dasshiba7894@gmail.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <FaPhone className="text-xl text-blue-500" />

                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="text-white">
                                        +91 7894896546
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <FaMapMarkerAlt className="text-xl text-blue-500" />

                                <div>
                                    <p className="text-sm text-gray-500">Location</p>
                                    <p className="text-white">
                                        India
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Social Links */}
                        <div className="mt-8 flex gap-5 text-2xl">

                            <a
                                href="https://github.com/Dasshiba2025"
                                target="_blank"
                                className="text-gray-400 transition hover:text-white"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/Das-Shiba"
                                target="_blank"
                                className="text-gray-400 transition hover:text-blue-500"
                            >
                                <FaLinkedin />
                            </a>

                            <a
                                href="mailto:dasshiba7894@gmail.com"
                                target="_blank"
                                className="text-gray-400 transition hover:text-white"
                            >
                                <FaEnvelope/>
                            </a>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <form action="https://formspree.io/f/xnnolzqy" id="contact-form" method="post" className="rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm">

                        <div className="grid gap-6 sm:grid-cols-2">

                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                                />
                            </div>

                        </div>

                        {/* Message */}
                        <div className="mt-6">
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Message
                            </label>

                            <textarea
                                rows="5"
                                name="message"
                                placeholder="Write your message..."
                                className="w-full resize-none rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                            ></textarea>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 hover:shadow-lg"
                        >
                            Send Message
                        </button>

                    </form>

                </div>
            </div>
        </section>
    );
}

export default Contact;