"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  });

  const btnClass =
    "w-full bg-black text-white py-3 rounded-lg text-lg font-semibold transition hover:bg-[#8A0303] hover:text-black";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your reset password logic here, e.g. API call
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <motion.div
        {...fadeUp(0)}
        className="bg-white shadow-2xl rounded-2xl p-10 max-w-md w-full"
      >
        <h2 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
          Reset Your Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>

          <button type="submit" className={btnClass}>
            Reset Password
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Remembered your password?{" "}
            <Link href="/login" className="font-semibold text-black hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
