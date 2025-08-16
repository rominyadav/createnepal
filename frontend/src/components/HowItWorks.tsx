"use client";
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
});

export default function HowItWorks() {
  return (
    <section className="py-12 bg-gray-50">
      <motion.div {...fadeUp(0)} className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { step: "Step 1: Sign Up", text: "Join as a brand or influencer." },
            { step: "Step 2: Match & Collaborate", text: "Use AI to find partners and launch campaigns." },
            { step: "Step 3: Track & Grow", text: "Analyze results and scale your marketing." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              {...fadeUp(i * 0.15)}
              className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition"
            >
              <h4 className="font-bold mb-2">{item.step}</h4>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
