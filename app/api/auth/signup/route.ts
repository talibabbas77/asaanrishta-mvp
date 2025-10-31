import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db/mysql';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
    try {
        const {
            first_name,
            last_name,
            email,
            password,
            gender,
            mobile_no,
            date_of_birth,
            religion,
            marital_status,
            cast,
            height,
            education,
            occupation
        } = await request.json();

        if (!first_name || !email || !password || !gender) {
            return NextResponse.json(
                { success: false, message: 'First name, email, password, and gender are required' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUsers = await db.query(
            'SELECT * FROM Users WHERE email = ?',
            [email]
        );

        if (existingUsers && existingUsers.length > 0) {
            return NextResponse.json(
                { success: false, message: 'Email already exists' },
                { status: 409 }
            );
        }

        // Hash password (for production)
        // const hashedPassword = await bcrypt.hash(password, 10);
        // For MVP, storing plain text (REMOVE IN PRODUCTION)
        const hashedPassword = password;

        // Create user - only include fields with values to avoid default value issues
        const userData: any = {
            first_name,
            email,
            password: hashedPassword,
            gender,
            mobile_no: mobile_no || '',
            status: 'active',
            created_date: new Date(),
            updated_date: new Date(),
            is_superuser: 0, // Default to regular user
            is_staff: 0, // Default to non-staff
            is_active: 1, // Default to active user
            date_joined: new Date(), // User joined date
        };

        // Add optional fields only if they have values
        if (last_name) userData.last_name = last_name;
        if (date_of_birth) userData.date_of_birth = date_of_birth;
        if (religion) userData.religion = religion;
        if (marital_status) userData.marital_status = marital_status;
        if (cast) userData.cast = cast;
        if (height) userData.height = height;
        if (education) userData.education = education;
        if (occupation) userData.occupation = occupation;

        const userId = await db.createUser(userData);

        // Get created user
        const newUser = await db.getUserById(userId);

        if (!newUser) {
            return NextResponse.json(
                { success: false, message: 'Failed to create user' },
                { status: 500 }
            );
        }

        // Return user data (excluding password)
        const { password: _, ...userWithoutPassword } = newUser;

        return NextResponse.json({
            success: true,
            user: userWithoutPassword,
            token: `token_${userId}_${Date.now()}`, // Simple token for MVP
        });
    } catch (error: any) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { success: false, message: 'Server error' },
            { status: 500 }
        );
    }
}

