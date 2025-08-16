import { AuthResponse, ApiResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'BUSINESS' | 'CREATOR';
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  role: 'BUSINESS' | 'CREATOR';
  [key: string]: unknown;
}


const api = {
  post: async <T, D = unknown>(endpoint: string, data: D): Promise<ApiResponse<T>> => {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log(`Making API request to: ${url}`, {
      endpoint,
      data,
      baseUrl: API_BASE_URL
    });

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      console.log(`Response status:`, response.status);
      
      try {
        const responseData = await response.json();
        console.log('Response data:', responseData);
        
        if (!response.ok) {
          console.error('Request failed:', {
            status: response.status,
            data: responseData
          });
          return { 
            error: responseData.message || 'Something went wrong',
            status: response.status 
          };
        }

        return { data: responseData };
      } catch (parseError) {
        console.error('Failed to parse response:', parseError);
        return {
          error: 'Invalid response from server',
          status: response.status
        };
      }
    } catch (networkError) {
      console.error('Network Error:', networkError);
      return { 
        error: 'Cannot connect to server. Please ensure the backend is running.',
        status: 500
      };
    }
  },
};

export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    console.log('Login API response:', response);
    return response;
  },

  signup: (data: SignupData) => 
    api.post<AuthResponse>('/auth/signup', data),

  signupCreator: (data: Omit<SignupData, 'role'>) => 
    api.post<AuthResponse>('/auth/signup', { ...data, role: 'CREATOR' as const }),

  signupBusiness: (data: Omit<SignupData, 'role'>) => 
    api.post<AuthResponse>('/auth/signup', { ...data, role: 'BUSINESS' as const }),

  forgotPassword: (email: string) =>
    api.post<{ message: string }>('/auth/forgot-password', { email }),

  logout: async (): Promise<void> => {
    try {
      await fetch('/api/auth/clear-token', { 
        method: 'POST',
        credentials: 'include' 
      });
      // Force a full page reload to clear all application state
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
      // Even if there's an error, still redirect to login
      window.location.href = '/login';
    }
  }
};

const apiExports = {
  auth: authApi,
};

export default apiExports;
