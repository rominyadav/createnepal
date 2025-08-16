"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function InfluencersPage() {
  return (
    <div className="min-h-screen bg-white py-12">
      <motion.div {...fadeUp(0)} className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">For Influencers</h1>
        <p className="text-lg text-gray-600 mb-8">Join CreateNepal to collaborate with leading brands, monetize your content, and grow your personal brand.</p>
        
        <div className="text-left space-y-6 bg-gray-50 p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800">Why Join Us?</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Access exclusive campaigns from top-tier brands.</li>
            <li>Fair and transparent compensation for your work.</li>
            <li>Tools to manage your collaborations and payments easily.</li>
            <li>Opportunities to network and grow within the creator community.</li>
          </ul>
        </div>

        <motion.div {...fadeUp(0.3)} className="mt-10">
          <Link href="/signup/creator" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-8 py-3 text-center transition-all duration-300 ease-in-out">
            Join Now
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
