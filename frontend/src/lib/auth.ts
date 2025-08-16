import { UserRole } from '@/types';

export const setAuthToken = (token: string): void => {
  // This is just a fallback, the actual token is stored in HTTP-only cookie
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

export const removeAuthToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

export const getUserRole = (): UserRole | null => {
  if (typeof window !== 'undefined') {
    const role = localStorage.getItem('user_role');
    return role as UserRole || null;
  }
  return null;
};

export const setUserRole = (role: UserRole): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('user_role', role);
  }
};

export const clearAuthData = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_role');
  }
};
