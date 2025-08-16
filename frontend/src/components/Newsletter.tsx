"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
});

const btnClass =
  "border bg-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-black transition";

export default function Newsletter() {
  return (
    <section className="py-12 bg-white text-center">
      <motion.div {...fadeUp(0)} className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to Our Newsletter</h2>
        <p className="mb-6 text-gray-600">
          Stay updated with the latest in influencer marketing.
        </p>
        <form className="max-w-md mx-auto flex items-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-l-lg focus:ring-purple-500 focus:border-purple-500 transition"
          />
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-r-lg transition-all ease-in duration-75"
          >
            Subscribe
          </button>
        </form>
        <p className="text-sm mt-4 text-gray-500">
          We respect your privacy.{" "}
          <Link href="/privacy" className="hover:text-purple-600 transition-colors">
            Policy
          </Link>
          .
        </p>
      </motion.div>
    </section>
  );
}
