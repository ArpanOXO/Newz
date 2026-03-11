import React from "react";
import { MdOutlineNewspaper } from "react-icons/md";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">

        {/* Logo Section */}
        <div>
          <div className="flex items-center gap-2 text-white text-xl font-bold mb-3">
            <MdOutlineNewspaper size={28} />
            <span>NewsHub</span>
          </div>

          <p className="text-sm text-gray-400">
            Stay updated with the latest breaking news, technology,
            business and global events all in one place.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2">

            <NavLink to="/" className="hover:text-white transition">
              Home
            </NavLink>

            <NavLink to="/discover" className="hover:text-white transition">
              Discover
            </NavLink>

            <NavLink to="/about" className="hover:text-white transition">
              About
            </NavLink>

            <NavLink to="/contact" className="hover:text-white transition">
              Contact
            </NavLink>

          </div>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Follow Us
          </h3>

          <div className="flex gap-4 text-xl">

            <a
              href="https://github.com/ArpanOXO"
              className="hover:text-white transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="hover:text-white transition"
            >
              <FaTwitter />
            </a>

            <a
              href="https://www.linkedin.com/in/arpan-paruya-5b264a238/"
              className="hover:text-white transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} NewsHub. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;