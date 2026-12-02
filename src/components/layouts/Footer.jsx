import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaArrowUp,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/30 backdrop-blur-sm">
            <div className="mx-auto max-w-7xl px-6 py-10">

                {/* Copyright */}
                <div className="text-center text-sm text-gray-500">
                    <p>
                        © {new Date().getFullYear()} Shiba Das. All rights reserved.
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;