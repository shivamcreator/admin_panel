import { NextRequest, NextResponse } from 'next/server';
import { initializeDatabase } from '@/database/connection';

export async function GET(req: NextRequest) {
  try {
    await initializeDatabase();
    
    return NextResponse.json({
      message: 'Database connection successful!',
      status: 'Connected',
      timestamp: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Database test error:', error);
    return NextResponse.json(
      { 
        error: error.message || 'Database connection failed',
        status: 'Error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
