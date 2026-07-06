import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-5 left-0 w-full z-50 flex justify-center px-5">

      <nav className="w-full max-w-7xl bg-[#141c2b]/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-lg">

        <div className="flex items-center justify-between px-10 py-5">

          {/* Logo */}

          <a href="#home" className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-600"></div>

            <h1 className="text-4xl font-bold text-white">
              Lakshmi.A
            </h1>

          </a>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-12">

            <li>
              <a
                href="#home"
                className="text-cyan-400 font-semibold hover:text-cyan-300 duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="text-gray-300 hover:text-cyan-400 duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className="text-gray-300 hover:text-cyan-400 duration-300"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#skills"
                className="text-gray-300 hover:text-cyan-400 duration-300"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="text-gray-300 hover:text-cyan-400 duration-300"
              >
                Contact
              </a>
            </li>

          </ul>

          {/* Social Icons */}

          <div className="hidden lg:flex items-center gap-4">

            {/* GitHub */}

            <a
              href="https://github.com/annnalakshmi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-2xl border border-white/10 bg-[#1f2937] hover:bg-cyan-500 hover:text-black text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <FaGithub size={26} />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/lakshmi-anna-439a7a36b"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-2xl border border-white/10 bg-[#1f2937] hover:bg-cyan-500 hover:text-black text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <FaLinkedin size={26} />
            </a>

          </div>

          {/* Mobile Menu Button */}

          <button
            className="lg:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>

        </div>

        {/* Mobile Menu */}

        {menuOpen && (

          <div className="lg:hidden px-8 pb-8">

            <ul className="space-y-6 text-center">

              <li>
                <a
                  href="#home"
                  onClick={() => setMenuOpen(false)}
                  className="block text-cyan-400 text-lg"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-300"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-300"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-300"
                >
                  Skills
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block text-gray-300"
                >
                  Contact
                </a>
              </li>

            </ul>

            {/* Mobile Social Icons */}

            <div className="flex justify-center gap-5 mt-8">

              <a
                href="https://github.com/annnalakshmi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-[#1f2937] hover:bg-cyan-500 hover:text-black text-white flex items-center justify-center duration-300"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/lakshmi-anna-439a7a36b"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-[#1f2937] hover:bg-cyan-500 hover:text-black text-white flex items-center justify-center duration-300"
              >
                <FaLinkedin size={22} />
              </a>

            </div>

          </div>

        )}

      </nav>

    </header>
  );
}

export default Navbar;