"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const stats = [
  { number: "5K+", text: "Verified Influencers" },
  { number: "100+", text: "Countries" },
  { number: "4.9/5", text: "User Rating" },
  { number: "500+", text: "Successful Campaigns" },
];

export default function Stats() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.text}
            {...fadeUp(i * 0.1)}
            className="hover:scale-105 transition-transform"
          >
            <h3 className="text-4xl font-bold text-primary">{stat.number}</h3>
            <p>{stat.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
