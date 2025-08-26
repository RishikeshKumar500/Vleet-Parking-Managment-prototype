"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaVideo, FaBroom, FaCar } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "CCTV Surveillance",
      description:
        "Our advanced CCTV systems provide 24/7 monitoring to ensure maximum security. With high-definition cameras and live-feed integration, we create safe environments for businesses and communities.",
      icon: <FaVideo className="text-5xl text-blue-500" />,
      image: "/cctv.jpg",
    },
    {
      id: 2,
      title: "Cleaning & Maintenance",
      description:
        "A clean space is a productive space. Our professional cleaning staff ensures hygienic and well-maintained surroundings for offices, residential complexes, and public facilities.",
      icon: <FaBroom className="text-5xl text-green-500" />,
      image: "/cleaning.jpg",
    },
    {
      id: 3,
      title: "Parking Management",
      description:
        "We provide modern parking management solutions with real-time tracking, ticketless entry, and digital payments — ensuring a seamless experience for both customers and staff.",
      icon: <FaCar className="text-5xl text-red-500" />,
      image: "/parking-lot.jpg",
    },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center py-16"
      >
        Our Services
      </motion.h1>

      {services.map((service, index) => (
        <motion.section
          key={service.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.2 }}
          className={`flex flex-col md:flex-row items-center max-w-6xl mx-auto py-16 px-6 gap-10 ${
            index % 2 === 1 ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Image */}
          <div className="relative w-full md:w-1/2 h-72 rounded-xl overflow-hidden shadow-lg">
            <Image
              src={service.image}
              alt={service.title}
              layout="fill"
              objectFit="cover"
              className="rounded-xl"
            />
          </div>

          {/* Text */}
          <div className="md:w-1/2 flex flex-col items-start text-left">
            {service.icon}
            <h2 className="text-3xl font-semibold mt-4">{service.title}</h2>
            <p className="mt-4 text-gray-300 leading-relaxed text-lg">
              {service.description}
            </p>
          </div>
        </motion.section>
      ))}
    </div>
  );
}
