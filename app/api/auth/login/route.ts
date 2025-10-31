import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db/mysql';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { success: false, message: 'Email and password are required' },
                { status: 400 }
            );
        }

        // Check if user exists
        const users = await db.query(
            'SELECT * FROM Users WHERE email = ?',
            [email]
        );

        if (!users || users.length === 0) {
            return NextResponse.json(
                { success: false, message: 'Invalid email or password' },
                { status: 401 }
            );
        }

        const user = users[0];

        // In a real app, verify password with bcrypt
        // For MVP, simple comparison (REMOVE IN PRODUCTION)
        // const isPasswordValid = await bcrypt.compare(password, user.password);
        // Using simple comparison for MVP only
        const isPasswordValid = user.password === password;

        if (!isPasswordValid) {
            return NextResponse.json(
                { success: false, message: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Return user data (excluding password)
        const { password: _, ...userWithoutPassword } = user;

        return NextResponse.json({
            success: true,
            user: userWithoutPassword,
            token: `token_${user.user_id}_${Date.now()}`, // Simple token for MVP
        });
    } catch (error: any) {
        console.error('Login error:', error);
        return NextResponse.json(
            { success: false, message: 'Server error' },
            { status: 500 }
        );
    }
}

