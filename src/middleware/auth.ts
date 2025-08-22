import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: number;
    email: string;
  };
}

export function authenticateToken(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    throw new Error('Access token required');
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as any;
    return user;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

export function withAuth(handler: (req: AuthenticatedRequest) => Promise<Response>) {
  return async (req: NextRequest) => {
    try {
      const user = authenticateToken(req);
      (req as AuthenticatedRequest).user = user;
      return await handler(req as AuthenticatedRequest);
    } catch (error: any) {
      return new Response(
        JSON.stringify({ error: error.message }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
  };
}
