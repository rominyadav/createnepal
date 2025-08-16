'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      try {
        // First try to get user data from localStorage (faster, more reliable)
        let userData = null;
        
        if (typeof window !== 'undefined') {
          const userFromStorage = localStorage.getItem('user');
          if (userFromStorage) {
            userData = JSON.parse(userFromStorage);
            console.log('Found user in localStorage:', userData);
          }
        }
        
        // If not in localStorage, try cookies
        if (!userData) {
          console.log('User not found in localStorage, checking cookies...');
          const userCookie = document.cookie
            .split('; ')
            .find(row => row.startsWith('user='));
            
          if (!userCookie) {
            throw new Error('User data not found');
          }
          
          userData = JSON.parse(decodeURIComponent(userCookie.split('=')[1]));
          console.log('Found user in cookies:', userData);
        }
        
        if (!userData.role) {
          console.error('User role not found in user data:', userData);
          throw new Error('User role not found');
        }
        
        const userRole = userData.role;
        console.log('Redirecting user with role:', userRole);
        
        // Map database roles to dashboard routes (using exact case from database)
        if (userRole === 'BRAND') {
          router.replace('/dashboard/business');
        } else if (userRole === 'INFLUENCER') {
          router.replace('/dashboard/creator');
        } else {
          console.error('Unknown user role:', userRole);
          // Default to business dashboard for unknown roles to prevent blocking users
          router.replace('/dashboard/business');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/login');
      }
    };

    checkAuthAndRedirect();
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-800">Redirecting to your dashboard...</h2>
        <p className="text-gray-600 mt-2">Please wait while we load your account information.</p>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';
