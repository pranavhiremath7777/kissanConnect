import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (global.useMockDb) {
        return { mock: true };
    }

    if (!MONGODB_URI) {
        console.warn('⚠️ MONGODB_URI is not defined. Falling back to in-memory mock database.');
        global.useMockDb = true;
        return { mock: true };
    }

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 2000,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
            console.log('✅ Connected to MongoDB.');
            return mongooseInstance;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        console.warn('⚠️ MongoDB connection failed. Falling back to in-memory mock database. Error:', e.message);
        global.useMockDb = true;
        return { mock: true };
    }

    return cached.conn;
}

export default dbConnect;
