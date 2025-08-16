"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VideoCollage from "./VideoCollage";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  const gradientBtnClass =
    "text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-300 ease-in-out";

  return (
    <section className="bg-gradient-to-r from-primary to-purple-600 text-white py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          {...fadeUp(0)} 
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
            AI-Powered Influencer Marketing Platform
          </h2>
          <p className="text-lg sm:text-xl md:text-xl mb-6 md:mb-8 opacity-90">
            Connect brands and influencers for authentic collaborations. Join our global network today.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 md:mb-12">
            <Link href="/brands" className={gradientBtnClass}>
              For Brands
            </Link>
            <Link href="/influencers" className={gradientBtnClass}>
              For Influencers
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          {...fadeUp(0.3)} 
          className="mt-6 md:mt-10"
        >
          <VideoCollage />
        </motion.div>
      </div>
    </section>
  );
}
