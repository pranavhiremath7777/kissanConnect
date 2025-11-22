import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        await dbConnect();
        const { phone, role } = await request.json();

        // Hardcoded admin credentials
        if (role === 'admin' && phone === '7204000250') {
            return NextResponse.json({
                success: true,
                data: {
                    name: 'Pranav',
                    phone: '7204000250',
                    role: 'admin'
                }
            });
        }

        // Check if user exists
        const user = await User.findOne({ phone, role });

        if (!user) {
            return NextResponse.json({ success: false, error: 'User not found. Please register first.' }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: user });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
