  "use client";
import { Button } from "@/components/ui/button";
  import { Input } from "@/components/ui/input";
  import { motion } from "framer-motion";
  import Image from "next/image";
  import React from "react";

  const HeroSection = () => {
    return (
      <div className="relative h-screen">
        <Image
          src="/hero.jpg"
          alt="Hero Image"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/60 bg-opacity-60"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2 md:top-1/3 md:-translate-y-1/2 text-center"
        >
          <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
              Stay in Style, Live in Comfort: Discover Your Perfect Rental Home
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8">
              Explore our curated selection of rental properties, each designed to
              offer the perfect blend of style, comfort, and convenience. Find
              your dream home today!
            </p>
            <div className="flex justify-center">
              <Input 
              type="text"
              value="search query"
              onChange={() => {}}
              placeholder="Search for a place to stay"
              className="w-full max-w-lg rounded-none rounded-l-xl border-none bg-white h-12"
              />
              <Button
              className="bg-secondary-500 text-white rounded-none rounded-r-xl border-none hover:bg-secondary-600 h-12">
                Search
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  export default HeroSection;
