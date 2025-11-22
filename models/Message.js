import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
    sender: {
        type: String, // Phone number or User ID
        required: true,
    },
    receiver: {
        type: String, // Phone number or User ID
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    read: {
        type: Boolean,
        default: false
    }
});

export default mongoose.models.Message || mongoose.model('Message', MessageSchema);
