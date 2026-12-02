import about_profile from '../../assets/images/about-profile.jpg';
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

function About() {

    const imageRef = useScrollAnimation();
    const textRef = useScrollAnimation();

    return (
        <section id="about" className="relative py-10">
            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:gap-12">

                <div ref={imageRef} className="about-image flex hover:bg-white/10 justify-center">
                    <img
                        src={about_profile}
                        alt="Shiba Das"
                        className="aspect-square w-full max-w-72 rounded-2xl object-cover shadow-2xl transition duration-300 hover:scale-105 md:aspect-auto md:h-100 md:max-w-none"
                    />
                </div>


                <div ref={textRef} className="about-text text-center md:text-left">

                    <h1 className="mb-2 text-4xl font-semibold text-blue-500">
                        About Me
                    </h1>

                    <h2 className="text-3xl font-bold leading-tight text-white sm:text-3xl lg:text-3xl">
                        Turning Ideas Into
                        <span className="text-blue-500"> Web Experiences</span>
                    </h2>

                    <p className="mt-6 leading-8 text-gray-300 text-wrap">
                        Hi, I’m Shiba Das, an aspiring full-stack developer dedicated to building modern, responsive, and user-friendly web applications. I enjoy turning complex ideas into clean, functional digital experiences.

                    </p>

                    <p className="mt-4 leading-8 text-gray-300 text-wrap">
                        My core tech stack includes React,Bootstrap Tailwind CSS, Django, Python, Laravel, PHP, and MySQL. Currently, I am focused on sharpening my development skills and expanding my technical toolkit by building real-world projects. I am always eager to collaborate, tackle new coding challenges, and contribute to impactful software solutions.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {/* cards */}
                    </div>

                </div>
            </div>
        </section>
    );
}

export default About;