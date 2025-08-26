import React from "react";
import Image from "next/image";
import { FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-4 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo + Tagline */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Vleet Logo"
            width={90}
            height={90}
            priority
          />
          <p className="text-xs md:text-sm text-gray-400">
            Smart Parking Management for India
          </p>
        </div>

        {/* Social Media */}
        <div className="flex gap-5">
          <a
            href="#"
            className="transition hover:text-[#0A66C2]" // LinkedIn Blue
            aria-label="LinkedIn"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="#"
            className="transition hover:text-white" // GitHub stays white
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="#"
            className="transition hover:text-[#FF0000]" // YouTube Red
            aria-label="YouTube"
          >
            <FaYoutube size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-6 pt-3 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} VLEET. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
