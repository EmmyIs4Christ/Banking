import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from './jwt';
import { connectDB } from './database';
import { User } from './models/User';

export async function getAuthenticatedUser() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('auth-token')?.value;

    if (!token) {
      console.log('No token found from auth.ts')
      return null;
    }

    const decoded = await verifyToken(token);
    if (!decoded) {
      console.log("Failed to verify token from auth.ts");
      return null;
    }

    await connectDB();
    const user = await User.findById(decoded.userId).select('-password');
    
    return user;
  } catch {
      console.log("Error from auth.ts");

    return null;
  }
}

export async function requireAuth() {
  const user = await getAuthenticatedUser();
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}