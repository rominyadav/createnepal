// Type declarations for Next.js API routes
declare module '@/lib/api' {
  import { ApiResponse, AuthResponse, SignupData } from '../../lib/api';
  
  export const authApi: {
    login: (email: string, password: string) => Promise<ApiResponse<AuthResponse>>;
    signup: (data: SignupData) => Promise<ApiResponse<AuthResponse>>;
    signupCreator: (data: Omit<SignupData, 'role'>) => Promise<ApiResponse<AuthResponse>>;
    signupBusiness: (data: Omit<SignupData, 'role'>) => Promise<ApiResponse<AuthResponse>>;
    forgotPassword: (email: string) => Promise<ApiResponse<{ message: string }>>;
  };

  // Re-export types for convenience
  export * from '../../lib/api';
}
