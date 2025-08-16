"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupRoleSelection() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <h1 className="text-4xl font-extrabold mb-12 text-center text-black tracking-wide">
        Join CreateNepal
      </h1>

      <div className="flex flex-col md:flex-row gap-10 max-w-3xl w-full justify-center">
        <button
          onClick={() => router.push("/signup/business")}
          className="flex-1 bg-black text-white py-6 rounded-3xl text-2xl font-semibold shadow-lg hover:bg-[#8A0303] transition"
        >
          I am a Business
        </button>
        <button
          onClick={() => router.push("/signup/creator")}
          className="flex-1 border-2 border-black text-black py-6 rounded-3xl text-2xl font-semibold shadow-sm hover:bg-gray-100 transition"
        >
          I am a Creator
        </button>
      </div>
    </div>
  );
}
