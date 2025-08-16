import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const { token, user } = await request.json();
    
    if (!token) {
      return new NextResponse('Token is required', { status: 400 });
    }

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
      path: '/',
      maxAge: 60 * 60, // 1 hour
    };

    // Create response with cookies
    const response = NextResponse.json({ success: true });
    
    // Set the token in an HTTP-only cookie
    response.cookies.set({
      name: 'token',
      value: token,
      ...cookieOptions
    });
    
    // If user data is provided, store it in a separate cookie
    if (user) {
      response.cookies.set({
        name: 'user',
        value: JSON.stringify(user),
        ...cookieOptions,
        httpOnly: false // We need to access this client-side
      });
    }
    
    return response;
  } catch (error) {
    console.error('Error setting token:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
