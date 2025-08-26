"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LoginPage() {
  const { data: session, status } = useSession();

  // Loading state
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  // 🔥 If logged in → show Dashboard instead of login
  if (session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl p-10 flex flex-col items-center"
        >
          <Image
            src={session.user?.image || "/logo.png"}
            alt="Profile"
            width={120}
            height={120}
            className="rounded-full mb-4"
          />
          <h1 className="text-2xl font-bold text-white mb-2">
            Welcome, {session.user?.name}
          </h1>
          <p className="text-gray-400 text-sm mb-6">{session.user?.email}</p>

          <button
            onClick={() => signOut()}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-500 transition shadow"
          >
            Logout
          </button>
        </motion.div>
      </div>
    );
  }

  // 🔥 If not logged in → show your login card
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl p-10 flex flex-col items-center"
      >
        {/* Logo */}
        <div className="mb-6">
          <Image
            src="/logo.png"
            alt="Logo"
            width={180}
            height={180}
            className="object-contain"
          />
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 text-sm mb-8">
          Sign in to continue to your account
        </p>

        {/* Google Login */}
        <button
          onClick={() => signIn("google")}
          className="w-full mb-4 flex items-center cursor-pointer justify-center gap-3 px-4 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition shadow"
        >
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        {/* GitHub Login */}
        <button
          onClick={() => signIn("github")}
          className="w-full flex items-center justify-center gap-3 cursor-pointer px-4 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition shadow"
        >
          <FaGithub className="text-xl" />
          Continue with GitHub
        </button>

        {/* Divider */}
        <div className="flex items-center w-full my-6">
          <div className="flex-grow border-t border-gray-700"></div>
          <span className="px-4 text-gray-500 text-sm">or</span>
          <div className="flex-grow border-t border-gray-700"></div>
        </div>

        <p className="text-xs text-gray-500 text-center">
          By signing in, you agree to our{" "}
          <a href="/terms" className="underline hover:text-gray-300">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy" className="underline hover:text-gray-300">
            Privacy Policy
          </a>.
        </p>
      </motion.div>
    </div>
  );
}
