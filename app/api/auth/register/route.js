import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        await dbConnect();
        const { phone, role, name } = await request.json();

        // Check if user already exists
        const existingUser = await User.findOne({ phone });
        if (existingUser) {
            return NextResponse.json({ success: false, error: 'User already registered. Please login.' }, { status: 400 });
        }

        // Check if trying to register as admin
        if (role === 'admin') {
            const existingAdmin = await User.findOne({ role: 'admin' });
            if (existingAdmin) {
                return NextResponse.json({
                    success: false,
                    error: 'Admin account already exists. Only one admin is allowed.'
                }, { status: 403 });
            }
        }

        // Create new user
        const user = await User.create({
            name,
            phone,
            role
        });

        return NextResponse.json({ success: true, data: user });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
