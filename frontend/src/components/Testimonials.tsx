"use client";
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
});

export default function Testimonials() {
  return (
    <section className="py-12 bg-white">
      <motion.div {...fadeUp(0)} className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            `"CreateNepal transformed our influencer strategy!" - Brand X`,
            `"Easy collaborations and great earnings." - Influencer Y`,
            `"AI matching is a game-changer." - User Z`,
          ].map((quote, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.2)}
              className="p-6 bg-gray-50 rounded-lg hover:shadow-md transition"
            >
              <p className="italic mb-4">{quote.split(" - ")[0]}</p>
              <p className="font-bold">- {quote.split(" - ")[1]}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
