"use client";

import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Link from "next/link";
import Image from "next/image";
import logo from "../public/logo.png";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-1 justify-center">
        <span className="text-2xl font-bold text-primary">CreateNepal</span>
          <Image 
            src="/logo.png" 
            alt="CreateNepal Logo" 
            width={88} 
            height={88} 
            className="object-contain"
          />
          
        </Link>
        <Navbar />
      </div>
    </motion.header>
  );
}
