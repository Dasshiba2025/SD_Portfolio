import { useState } from "react";
import { FaCode, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
    const smoothScrollTo = (targetEl, duration = 1500) => {
        const targetPosition =
            targetEl.getBoundingClientRect().top + window.pageYOffset - 80;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const easeInOutQuad = (t) =>
            t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutQuad(progress);

            window.scrollTo(0, startPosition + distance * ease);

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const targetEl = document.getElementById(targetId);

        if (targetEl) {
            smoothScrollTo(targetEl, 1500);
        }
        setIsOpen(false);
    };

    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Certifications", href: "#certifications" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* Logo */}
                <a
                    href="#home"
                    className="flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                >
                    <FaCode className="text-2xl text-blue-500" />

                    <span className="text-xl font-bold text-white">
                        Shiba Das
                    </span>
                </a>

                {/* Desktop Menu */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.name} >
                            <a
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="inline-block rounded-2xl border border-transparent px-2 py-2 text-gray-300 transition duration-200 hover:border-blue-500 hover:text-blue-500"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop Resume */}
                <a
                    href="https://drive.google.com/file/d/1mCTTqiyP08RsryzzFB9zSsUBrVE0wHRV/view?usp=drivesdk" target="_blank"
                    className="hidden rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700 md:block"
                >
                    Resume
                </a>

                {/* Mobile Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-2xl text-white md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="border-t border-white/10 bg-black/90 px-6 py-5 backdrop-blur-md md:hidden">

                    <ul className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a

                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-gray-300 transition hover:text-blue-500"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}

                        {/* Mobile Resume */}
                        <li>
                            <a
                                href="/resume.pdf"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white transition hover:bg-blue-700"
                            >
                                Download Resume
                            </a>
                        </li>
                    </ul>

                </div>
            )}
        </header>
    );
}

export default Navbar;