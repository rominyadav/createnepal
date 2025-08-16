"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import { authApi } from "@/lib/api";
import { useRouter } from "next/navigation";

type UserRole = 'BUSINESS' | 'CREATOR';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("BUSINESS");
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    login: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  });

  const btnClass =
    "w-full bg-black text-white py-3 rounded-lg text-lg font-semibold transition hover:bg-[#8A0303] hover:text-black";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      email: "",
      password: "",
      login: ""
    };

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(prev => ({ ...prev, login: "" }));
    setIsSubmitting(true);
    
    try {
      console.log('Attempting login with:', { email: formData.email, password: formData.password, role });
      const response = await authApi.login(formData.email, formData.password);
      console.log('Login response:', response);
      
      if (response.data && response.data.token && response.data.user) {
        console.log('Login successful, storing token and user data');
        
        // Store user data in localStorage first
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(response.data.user));
          console.log('User data stored in localStorage');
        }

        // Then store the token and user data in cookies via API route
        const setTokenResponse = await fetch('/api/auth/set-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: response.data.token,
            user: {
              id: response.data.user.id,
              email: response.data.user.email,
              role: response.data.user.role,
              name: response.data.user.name
            }
          }),
          credentials: 'include' // Important for cookies to be set
        });

        if (!setTokenResponse.ok) {
          throw new Error('Failed to set authentication cookie');
        }

        // Always redirect to /dashboard first, which will handle the role-based redirection
        console.log('Redirecting to dashboard');
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrors(prev => ({ 
        ...prev, 
        login: 'An unexpected error occurred. Please try again.' 
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <motion.div
        {...fadeUp(0)}
        className="bg-white shadow-2xl rounded-2xl p-10 max-w-md w-full"
      >
        {/* Toggle */}
        <div className="relative flex bg-gray-200 rounded-full p-1 mb-8 shadow-inner select-none">
          <div
            className={`absolute top-1 left-1 w-1/2 h-[38px] bg-black rounded-full shadow-lg transition-transform duration-300 ease-in-out ${
              role === "CREATOR" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            onClick={() => setRole("BUSINESS")}
            className={`relative z-10 flex-1 text-center py-2 font-semibold cursor-pointer rounded-full transition-colors duration-300 ${
              role === "BUSINESS"
                ? "text-white"
                : "text-black hover:text-gray-700"
            }`}
          >
            Business
          </button>
          <button
            onClick={() => setRole("CREATOR")}
            className={`relative z-10 flex-1 text-center py-2 font-semibold cursor-pointer rounded-full transition-colors duration-300 ${
              role === "CREATOR"
                ? "text-white"
                : "text-black hover:text-gray-700"
            }`}
          >
            Creator
          </button>
        </div>

        <h2 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
          Login to CreateNepal
        </h2>

        {errors.login && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {errors.login}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={`w-full border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black transition`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black transition`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
            <div className="text-right mt-1">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-black hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            className={`${btnClass} ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Social logins for Influencers */}
        {role === "CREATOR" && (
          <motion.div {...fadeUp(0.2)} className="mt-8 space-y-3">
            {[
              {
                Icon: FcGoogle,
                label: "Continue with Google",
                bg: "bg-white",
                hover: "hover:bg-gray-100",
              },
              {
                Icon: FaApple,
                label: "Continue with Apple",
                bg: "bg-white",
                hover: "hover:bg-gray-100",
              },
              {
                Icon: FaFacebook,
                label: "Continue with Facebook",
                bg: "bg-white",
                hover: "hover:bg-gray-100",
                iconClass: "text-blue-600",
              },
            ].map(({ Icon, label, bg, hover, iconClass }, i) => (
              <button
                key={i}
                className={`w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 text-base font-medium ${bg} ${hover} transition`}
                disabled
                title="Coming soon"
              >
                <Icon size={22} className={iconClass} />
                {label}
              </button>
            ))}
          </motion.div>
        )}

        <div className="mt-10 text-center">
          <p className="text-sm font-medium mb-2">New to CreateNepal?</p>
          <Link
            href="/signup"
            className="inline-block px-8 py-3 bg-black text-white rounded-lg text-lg font-semibold hover:bg-[#8A0303] hover:text-black transition"
          >
            Sign Up
          </Link>
        </div>
      </motion.div>
    </div>
  );
}