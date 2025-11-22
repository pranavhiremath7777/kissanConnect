import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
        unique: true,
        maxlength: [10, 'Phone number cannot be more than 10 characters'],
    },
    role: {
        type: String,
        enum: ['farmer', 'buyer', 'admin'],
        default: 'farmer',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
