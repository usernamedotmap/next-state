"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

const CallToActionSection = () => {
  return (
    <div className="relative py-24">
      <Image
        src="/cta-background.jpg"
        alt="Call to Action Background"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/40 bg-opacity-60"></div>
      <motion.div
        initial={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative max-w-4xl xl:max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 md:mr-10">
                <h2 className="text-2xl font-bold text-white">
                    Find Your Dream Rental Home Today!
                </h2>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CallToActionSection;
