// User roles
export type UserRole = 'BUSINESS' | 'CREATOR';

// API response type
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status?: number;
}

// Auth response type
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
    name: string;
  };
}
