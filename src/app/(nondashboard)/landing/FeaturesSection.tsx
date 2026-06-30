"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const FeaturesSection = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-24 px-6 sm:px-8 lg:px-12 xl:px-16 bg-white"
    >
      <div className="max-w-4xl xl:max-w-6xl mx-auto">
        <motion.h2
          variants={itemVariants}
          className="text-3xl font-bold text-center mb-12 w-full sm:w-2/3 mx-auto"
        >
          Quickly find the perfect rental home with our easy-to-use search and
          filter options, tailored to your preferences.
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 xl:gap-16">
          {[0, 1, 2].map((index) => (
            <motion.div
              variants={itemVariants}
              key={index}
              className="bg-gray-100 p-6 rounded-lg shadow-md"
            >
                <FeatureCard
                imageSrc={`/landing-search${3 - index}.png`} 
                title={
                    ["Trust and Safety", "Convenience and Comfort", "Wide Selection"][index]
                }
                description={
                    [
                    "Our platform prioritizes your safety and security, ensuring a trustworthy rental experience.",
                    "Enjoy a seamless rental process with our user-friendly interface and helpful features.",
                    "Browse through a diverse range of properties to find your ideal rental home."
                    ][index]
                }
                linkText={["Learn More", "Discover More", "Explore Options"][index]}
                linkHref={["/explore", "/search", "/discover"][index]}
                />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const FeatureCard = ({
  imageSrc,
  title,
  description,
  linkText,
  linkHref,
}: {
  imageSrc: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}) => (
  <div className="text-center">
    <div className="p-4 rounded-lg  mb-4 flex items-center justify-center h-48">
      <Image
        src={imageSrc}
        width={400}
        height={400}
        className="w-full h-full object-contain"
        alt={title}
      />
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="mb-4">{description}</p>
    <Link
      href={linkHref}
      className="inline-block border-gray-300 rounded- px-4  py-4 hover:bg-gray-400"
      scroll={false}
    >
      {linkText}
    </Link>
  </div>
);

export default FeaturesSection;
