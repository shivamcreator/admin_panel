import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase } from '@/database/connection';
import { AuthService } from '@/services/AuthService';

export async function POST(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await req.json();
    const { email, password, firstName, lastName } = body;

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const authService = new AuthService();
    const user = await authService.register({
      email,
      password,
      firstName,
      lastName,
    });

    return NextResponse.json({
      message: 'User registered successfully',
      user,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}
