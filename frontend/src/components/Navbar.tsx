import Link from 'next/link';

const btnClass = "border bg-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-black transition";
const btnOutlineClass = "border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-black transition";

export default function Navbar() {
  return (
    <nav className="space-x-4 flex items-center">
      <Link href="/features" className="text-gray-800 hover:text-purple-600 font-medium px-3 py-2 rounded-md hover:bg-purple-600/10 transition-colors">
        Features
      </Link>
      <Link href="/pricing" className="text-gray-800 hover:text-purple-600 font-medium px-3 py-2 rounded-md hover:bg-purple-600/10 transition-colors">
        Pricing
      </Link>
      <Link href="/blog" className="text-gray-800 hover:text-purple-600 font-medium px-3 py-2 rounded-md hover:bg-purple-600/10 transition-colors">
        Blog
      </Link>

      {/* Sign Up Button */}
      <div className="relative inline-flex group">
        <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-lg blur-lg group-hover:opacity-100 group-hover:-inset-0.5 group-hover:duration-200"></div>
        <Link 
          href="/signup" 
          className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-gray-900 bg-white rounded-lg transition-all duration-200 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-300"
        >
          Sign Up
        </Link>
      </div>

      {/* Log In Button */}
      <div className="relative inline-flex group">
        <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-lg blur-lg group-hover:opacity-100 group-hover:-inset-0.5 group-hover:duration-200"></div>
        <Link 
          href="/login" 
          className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-gray-900 bg-white rounded-lg transition-all duration-200 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-300"
        >
          Log In
        </Link>
      </div>
    </nav>
  );
}
