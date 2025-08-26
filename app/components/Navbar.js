"use client";
import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { useSession, signIn, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <nav className="h-[8vh] px-6 md:px-10 bg-black flex justify-between items-center sticky top-0 z-20 backdrop-blur-md bg-opacity-90">
      {/* Logo */}
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="Logo"
          width={140}
          height={140}
          className="cursor-pointer"
        />
      </div>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex space-x-8 text-md font-semibold text-white">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        {session && <li><Link href="/dashboard">Dashboard</Link></li>}
      </ul>

      {/* Desktop Auth */}
      <div className="hidden md:flex items-center space-x-4">
        {!session ? (
          <button
            onClick={() => signIn()}
            className="px-4 cursor-pointer py-1.5 rounded-md bg-white text-black text-sm font-medium hover:bg-gray-200 transition"
          >
            Sign Up
          </button>
        ) : (
          <div className="relative">
            {/* Avatar */}
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-2 focus:outline-none"
            >
              <Image
                src={session.user?.image || "/default-avatar.png"}
                alt="User Avatar"
                width={36}
                height={36}
                className="rounded-full border cursor-pointer border-gray-600"
              />
              <span className="text-white text-sm font-medium">
                {session.user?.name?.split(" ")[0]}
              </span>
            </button>

            {/* Dropdown */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-44 bg-gray-900 rounded-lg shadow-lg overflow-hidden border border-gray-700 z-30"
                >
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 text-sm text-white hover:bg-gray-800"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-800"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white focus:outline-none"
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-3 w-48 bg-black rounded-md shadow-lg py-4 px-5 flex flex-col space-y-4 text-white">
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            {session && <Link href="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>}

            <hr className="border-gray-700" />

            {!session ? (
              <button
                onClick={() => signIn()}
                className="w-full px-4 py-1.5 rounded-md bg-white text-black text-sm font-medium hover:bg-gray-200 transition"
              >
                Sign Up
              </button>
            ) : (
              <button
                onClick={() => signOut()}
                className="w-full px-4 py-1.5 rounded-md border border-gray-500 text-white text-sm hover:border-white hover:text-gray-200 transition"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default memo(Navbar);
