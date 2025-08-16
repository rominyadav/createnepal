'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FiHome, FiSettings, FiUsers, FiDollarSign, FiLogOut } from 'react-icons/fi';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: 'BRAND' | 'INFLUENCER';
}

export default function Sidebar({ isOpen, onClose, userRole }: SidebarProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close sidebar when route changes
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const navItems = [
    { 
      name: 'Dashboard', 
      href: userRole === 'BRAND' ? '/dashboard/business' : '/dashboard/creator',
      icon: <FiHome className="w-5 h-5" />
    },
    { 
      name: 'Campaigns', 
      href: userRole === 'BRAND' ? '/dashboard/business/campaigns' : '/dashboard/creator/campaigns',
      icon: <FiDollarSign className="w-5 h-5" />
    },
    { 
      name: 'Analytics', 
      href: userRole === 'BRAND' ? '/dashboard/business/analytics' : '/dashboard/creator/analytics',
      icon: <FiUsers className="w-5 h-5" />
    },
    { 
      name: 'Settings', 
      href: userRole === 'BRAND' ? '/dashboard/business/settings' : '/dashboard/creator/settings',
      icon: <FiSettings className="w-5 h-5" />
    },
  ];

  if (!mounted) return null;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside 
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-in-out z-30 lg:translate-x-0`}
      >
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">Create Nepal</h1>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <button 
            className="w-full flex items-center px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => {
              // Handle logout
              localStorage.removeItem('user');
              document.cookie = 'user=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
              window.location.href = '/login';
            }}
          >
            <FiLogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
