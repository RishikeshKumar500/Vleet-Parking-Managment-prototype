"use client";

import Image from "next/image";
import { FaCar, FaShieldAlt, FaRupeeSign } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="w-full">
      {/* SECTION 1: Hero */}
      <section className="relative h-screen w-full flex items-center">
        {/* Background */}
        <Image
          src="/bg.jpg"
          alt="Parking background"
          fill
          priority
          className="object-cover -z-10"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 -z-10" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="px-10 md:px-24 max-w-2xl text-left"
        >
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Smart Parking <br /> Management for India
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Affordable, secure, and hassle-free vehicle parking solutions
            built for Indian cities. Manage parking with ease and confidence.
          </p>

          {/* Feature Icons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-wrap gap-6 mb-10 text-white"
          >
            <div className="flex items-center gap-2">
              <FaCar className="text-yellow-400 text-2xl" />
              <span>Easy Vehicle Management</span>
            </div>
            <div className="flex items-center gap-2">
              <FaShieldAlt className="text-green-400 text-2xl" />
              <span>Trusted Security</span>
            </div>
            <div className="flex items-center gap-2">
              <FaRupeeSign className="text-yellow-300 text-2xl" />
              <span>Low-Cost Services</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex gap-4"
          >
            <button className="bg-yellow-300 cursor-pointer text-green-900 font-semibold px-6 py-3 rounded-md hover:bg-yellow-200 transition">
              Get Started
            </button>
            <button className="border border-white cursor-pointer text-white font-semibold px-6 py-3 rounded-md hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: About */}
      <section className="py-20 px-10 md:px-24 bg-white text-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-green-700">
            Why Choose VLEET?
          </h2>
          <p className="text-lg text-gray-700 mb-10">
            VLEET is redefining parking management in India. From reducing
            congestion to offering safe and cost-effective parking spaces, our
            mission is to make urban mobility smoother and stress-free.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-lg shadow">
              <FaCar className="text-green-600 text-4xl mb-4 mx-auto" />
              <h3 className="font-semibold text-xl">Convenience</h3>
              <p className="text-gray-600 mt-2">
                Find and book parking instantly without the hassle.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded-lg shadow">
              <FaShieldAlt className="text-green-600 text-4xl mb-4 mx-auto" />
              <h3 className="font-semibold text-xl">Safety First</h3>
              <p className="text-gray-600 mt-2">
                Secure and monitored spaces to protect your vehicle.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded-lg shadow">
              <FaRupeeSign className="text-green-600 text-4xl mb-4 mx-auto" />
              <h3 className="font-semibold text-xl">Affordable</h3>
              <p className="text-gray-600 mt-2">
                Low-cost plans suited for every commuter in Indian cities.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: Contact / CTA */}
      <section className="py-20 px-10 md:px-24 bg-green-700 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Park Smarter?
          </h2>
          <p className="text-lg text-gray-100 mb-10">
            Join VLEET today and experience a new way of parking that saves time,
            money, and stress.
          </p>
          <button className="bg-yellow-300 cursor-pointer text-green-900 font-semibold px-8 py-4 rounded-md hover:bg-yellow-200 transition">
            Get Started Now
          </button>
        </motion.div>
      </section>
    </main>
  );
}
