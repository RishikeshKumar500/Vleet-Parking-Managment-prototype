import React from "react";
import Image from "next/image";
import { FaCar, FaBolt, FaGlobe, FaHandshake } from "react-icons/fa";
import bgImage from "../../public/about-1.jpg"; // keep image in public/

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center">
        <Image
          src={bgImage}
          alt="Parking background"
          fill
          priority
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
            About Us
          </h1>
          <p className="text-lg md:text-xl max-w-2xl opacity-90">
            Smart parking solutions built for modern businesses and communities.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We simplify parking management with technology-driven solutions
            that improve efficiency, accessibility, and customer experience.
            Our mission is to transform every parking space into a smart,
            reliable, and sustainable system.
          </p>
        </div>
      </section>

      {/* Vision / Values Section */}
      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Vision */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">Our Vision</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              We envision a future where finding and managing parking is
              seamless, stress-free, and eco-friendly. By leveraging innovation
              and design, we create smarter cities and better customer
              experiences.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaCar className="text-red-500 text-3xl mb-3" />
              <h3 className="text-lg font-semibold">Customer-First</h3>
              <p className="text-gray-600 text-sm">
                Putting user experience at the heart of everything we build.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaBolt className="text-yellow-500 text-3xl mb-3" />
              <h3 className="text-lg font-semibold">Efficiency</h3>
              <p className="text-gray-600 text-sm">
                Optimizing parking operations with innovative tech.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaGlobe className="text-green-500 text-3xl mb-3" />
              <h3 className="text-lg font-semibold">Sustainability</h3>
              <p className="text-gray-600 text-sm">
                Building eco-friendly solutions for future cities.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaHandshake className="text-blue-500 text-3xl mb-3" />
              <h3 className="text-lg font-semibold">Integrity</h3>
              <p className="text-gray-600 text-sm">
                Transparent, trustworthy, and reliable partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
    