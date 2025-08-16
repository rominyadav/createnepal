"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const features = [
  {
    title: "For Brands",
    desc: "Discover top influencers, launch AI-matched campaigns, and track ROI with advanced analytics.",
    link: "/signup/business",
    linkText: "Get Started →",
  },
  {
    title: "For Influencers",
    desc: "Grow your audience, connect with brands, and monetize your influence with AI-powered insights.",
    link: "/signup/creator",
    linkText: "Join Now →",
  },
];

export default function Features() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            {...fadeUp(i * 0.2)}
            className="relative rounded-xl p-[2px] shadow-lg hover:shadow-xl transition"
          >
            <div className="absolute inset-0 rounded-xl animate-border-spin [background:conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"></div>
            <div className="relative bg-white p-8 rounded-xl h-full">
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-600 mb-6">{feature.desc}</p>
              <Link
                href={feature.link}
                className="inline-block text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-semibold rounded-lg text-sm px-5 py-2.5 text-center transition-all"
              >
                {feature.linkText}
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}