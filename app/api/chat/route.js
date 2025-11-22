import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        await dbConnect();
        const { sender, receiver, text } = await request.json();

        const message = await Message.create({
            sender,
            receiver,
            text
        });

        return NextResponse.json({ success: true, data: message });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function GET(request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const user1 = searchParams.get('user1');
        const user2 = searchParams.get('user2');

        if (!user1 || !user2) {
            return NextResponse.json({ success: false, error: 'Both users required' }, { status: 400 });
        }

        // Fetch messages between these two users, sorted by time
        const messages = await Message.find({
            $or: [
                { sender: user1, receiver: user2 },
                { sender: user2, receiver: user1 }
            ]
        }).sort({ timestamp: 1 });

        return NextResponse.json({ success: true, data: messages });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
