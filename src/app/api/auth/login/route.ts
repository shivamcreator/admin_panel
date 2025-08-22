import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase } from '@/database/connection';
import { AuthService } from '@/services/AuthService';

export async function POST(req: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const authService = new AuthService();
    const result = await authService.login(email, password);

    return NextResponse.json({
      message: 'Login successful',
      ...result,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: error.message || 'Login failed' },
      { status: 401 }
    );
  }
}
