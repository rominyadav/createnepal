import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

type SuccessResponse = {
  success: true;
  message: string;
};

type ErrorResponse = {
  success: false;
  error: string;
};

export async function POST(): Promise<NextResponse<SuccessResponse | ErrorResponse>> {
  try {
    // Get the cookies instance
    const cookieStore = await cookies();
    
    // Clear the token cookie by setting an expired date
    cookieStore.set({
      name: 'token',
      value: '',
      expires: new Date(0),
      path: '/',
    });
    
    // Clear any additional auth-related cookies if they exist
    cookieStore.set({
      name: 'auth_token',
      value: '',
      expires: new Date(0),
      path: '/',
    });
    
    return NextResponse.json({ 
      success: true,
      message: 'Successfully logged out'
    });
  } catch (error) {
    console.error('Error clearing token:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to clear authentication token' 
      },
      { status: 500 }
    );
  }
}
