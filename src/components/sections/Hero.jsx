import profile from "../../assets/images/profile.jpg";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


function Hero() {

  const textRef = useScrollAnimation();
  const imageRef = useScrollAnimation();

  return (
    <section
      id="home"
      className="relative flex"
    >

      {/* Content */}
      <div className="relative min-h-screen z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 py-24 md:grid md:grid-cols-2">

        {/* Left Content */}
        <div ref={textRef} className="hero-text order-2 text-center md:order-1 md:text-left">

          <p className="mb-3 text-3xl font-semibold text-blue-500">
            👋 Hello, I'm
          </p>

          <h2 className="text-5xl font-bold leading-tight text-white md:text-5xl">
            Shiba Das
          </h2>

          <h2 className="mt-4 text-2xl font-medium text-gray-300">
            Python & Laravel Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            Full-stack developer specializing in high-converting, user-friendly web apps. I turn ideas into scalable products using React, Bootstrap, Tailwind CSS, Laravel(php), Django(python), and MySQL.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">

            <a href="#contact" className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700">
              Contact Me
            </a>

            <a href="https://drive.google.com/file/d/1mCTTqiyP08RsryzzFB9zSsUBrVE0wHRV/view?usp=drivesdk" target="_blank" className="rounded-lg border border-blue-600 px-6 py-3 font-medium text-blue-500 transition hover:bg-blue-600 hover:text-white">
              Download CV
            </a>

          </div>

          {/* Social Icons */}
          <div className="mt-8 flex justify-center gap-6 text-2xl text-white md:justify-start">

            <a href="https://github.com/Dasshiba2025" target="_blank" aria-label="GitHub">
              <FaGithub className="cursor-pointer transition hover:text-gray-400" />
            </a>

            <a href="https://www.linkedin.com/in/Das-Shiba" target="_blank" aria-label="LinkedIn">
              <FaLinkedin className="cursor-pointer transition hover:text-blue-500" />
            </a>

            <a href="mailto:dasshiba7894@gmail.com" target="_blank" aria-label="LinkedIn">
              <FaEnvelope className="cursor-pointer transition hover:text-gray-400" />
            </a>
          </div>

        </div>

        {/* Right Image */}
        <div ref={imageRef} className="hero-image order-1 flex justify-center md:order-2">
          <div className="relative rounded-full p-1 transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]">
            <img
              src={profile}
              alt="Profile"
              className="h-64 w-64 rounded-full object-cover shadow-2xl transition-transform duration-300 hover:scale-105 md:h-80 md:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;