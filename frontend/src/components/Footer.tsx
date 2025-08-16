"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
});

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
        <motion.div {...fadeUp(0)} className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <p className="mb-4">&copy; 2025 CreateNepal. All rights reserved.</p>
          <nav className="space-x-6 mb-4">
            <Link href="/about" className="hover:text-purple-600 transition-colors">About</Link>
            <Link href="/contact" className="hover:text-purple-600 transition-colors">Contact</Link>
            <Link href="/privacy" className="hover:text-purple-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-purple-600 transition-colors">Terms</Link>
          </nav>
          <div className="space-x-6">
            <Link href="https://twitter.com" className="hover:text-purple-600 transition-colors">Twitter</Link>
            <Link href="https://linkedin.com" className="hover:text-purple-600 transition-colors">LinkedIn</Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">info@createnepal.com | +1 (415) 320-2540</p>
        </motion.div>
      </footer>
  );
}
