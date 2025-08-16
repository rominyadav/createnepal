"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <motion.div {...fadeUp(0)} className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">For Brands</h1>
        <p className="text-lg text-gray-600 mb-8">Discover how CreateNepal helps you connect with the perfect influencers to elevate your brand's message and reach.</p>
        
        <div className="text-left space-y-6 bg-gray-50 p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800">Key Features for Brands</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>AI-powered matchmaking to find the most relevant influencers.</li>
            <li>Streamlined campaign management from start to finish.</li>
            <li>In-depth analytics to track ROI and campaign performance.</li>
            <li>Secure and transparent payment processing.</li>
          </ul>
        </div>

        <motion.div {...fadeUp(0.3)} className="mt-10">
          <Link href="/signup/business" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-8 py-3 text-center transition-all duration-300 ease-in-out">
            Get Started
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
