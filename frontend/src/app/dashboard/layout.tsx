'use client';

import { useEffect, useState } from 'react';
import UserNavbar from '@/components/dashboard/UserNavbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userData, setUserData] = useState<{role: 'BRAND' | 'INFLUENCER'; name?: string; email?: string} | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const getUserData = () => {
      try {
        // Try to get user data from localStorage
        if (typeof window !== 'undefined') {
          const userFromStorage = localStorage.getItem('user');
          if (userFromStorage) {
            const parsedUser = JSON.parse(userFromStorage);
            setUserData({
              role: parsedUser.role,
              name: parsedUser.name,
              email: parsedUser.email
            });
            return;
          }
        }

        // Fallback to cookies if not in localStorage
        const userCookie = document.cookie
          .split('; ')
          .find(row => row.startsWith('user='));
          
        if (userCookie) {
          const parsedUser = JSON.parse(decodeURIComponent(userCookie.split('=')[1]));
          setUserData({
            role: parsedUser.role,
            name: parsedUser.name,
            email: parsedUser.email
          });
        }
      } catch (error) {
        console.error('Error getting user data:', error);
      }
    };

    setMounted(true);
    getUserData();
  }, []);

  if (!mounted || !userData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <UserNavbar 
        userRole={userData.role} 
        userName={userData.name}
        userEmail={userData.email}
      />
      {/* Add padding top to account for fixed navbar */}
      <div className="pt-16 lg:pl-64">
        {children}
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';
