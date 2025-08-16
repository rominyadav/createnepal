"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
  });

  const btnClass =
    "border bg-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-black transition";
  const btnOutlineClass =
    "border border-black text-black px-4 py-2 rounded transition hover:bg-[#8A0303] hover:text-black";

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
